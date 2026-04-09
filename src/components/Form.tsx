import { Dispatch, useState, ChangeEvent, FormEvent, useEffect} from "react";
import { v4 as uuidv4 } from "uuid";
import { categories } from "../data/category";
import type { Activity } from "../types";
import { ActivityActions, ActivityState } from "../reducers/activity-reducers";

type FormProps = {
  dispatch: Dispatch<ActivityActions>;
  state: ActivityState;
};
const initialState: Activity = {
  id: uuidv4(),
  category: 1,
  name: "",
  calories: 0,
};
export default function Form({ dispatch, state }: FormProps) {
  
  const [activity, setActivity] = useState<Activity>(initialState);

  useEffect(() => {
    if (state.activeId) {
      const selectActivity = state.activities.filter( stateActivity => stateActivity.id === state.activeId ) [0]
      setActivity(selectActivity)
    }
  }, [state.activeId]);

  const handleOnchange = (
    e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>
  ) => {
    const isNumberField = ["category", "calories"].includes(e.target.id);
    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value,
    });
  };

  const isValidActivity = () => {
    const { name, calories } = activity;
    return name.trim() !== "" && calories > 0;
  };
  const handelSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "save-activity", payload: { newActivity: activity } });
    setActivity({
      ...initialState,
      id: uuidv4(),
    });
  };

  return (
    <form
      className="space-y-5 bg-white shadow p-10 rounded-lg"
      onSubmit={handelSubmit}
    >
      <div className=" grid grid-cols-1 gap-3">
        <label htmlFor="category">Categoria:</label>
        <select
          className="border border-slate-300 p-2 rounded-lg w-full bg-white"
          id="category"
          value={activity.category}
          onChange={handleOnchange}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className=" grid grid-cols-1 gap-3">
        <label htmlFor="name">Actividad:</label>
        <input
          id="name"
          type="text"
          className=" border border-slate-300 rounded-lg p-2"
          placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
          value={activity.name}
          onChange={handleOnchange}
        />
      </div>

      <div className=" grid grid-cols-1 gap-3">
        <label htmlFor="calories">Calorias:</label>
        <input
          id="calories"
          type="text"
          className=" border border-slate-300 rounded-lg p-2"
          placeholder="Ej. Calorias 300 o 500"
          value={activity.calories}
          onChange={handleOnchange}
        />
      </div>

      <input
        type="submit"
        className=" bg-gray-800 hover:bg-blue-700 w-full p-2 font-bold uppercase text-white cursor-pointer rounded-lg disabled:opacity-10"
        value={activity.category === 1 ? "Guardar Comida" : "Guardar Ejercicio"}
        disabled={!isValidActivity()}
      />
    </form>
  );
}

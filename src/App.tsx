import Form from "./components/Form";
import { useEffect, useMemo, useReducer } from "react";
import { activityReducer, initialState } from "./reducers/activity-reducers";
import ActivityList from "./components/ActivityList";
import CalorieTraker from "./components/CalorieTraker";

function App() {
  const [state, dispatch] = useReducer(activityReducer, initialState);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(state.activities));
  }, [state.activities]);

  const canRestarApp = () =>
    useMemo(() => state.activities.length, [state.activities]);

  return (
    <>
      <header className=" bg-lime-600 py-3">
        <div className=" max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>

          <button
            className=" bg-gray-800 hover:bg-gray-900 p-2 font-bold uppercase text-white rounded-lg text-sm disabled:opacity-10"
            disabled={!canRestarApp()}
            onClick={() => dispatch({ type: "reset-app" })}
          >
            Reiniciar App
          </button>
        </div>
      </header>

      <section className=" bg-lime-500 py-20 px-5">
        <div className=" max-w-4xl mx-auto">
          <Form dispatch={dispatch} state={state} />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
          <CalorieTraker activities={state.activities} />
        </div>
      </section>

      <section className="max-w-4xl p-10 mx-auto">
        <ActivityList activities={state.activities} dispatch={dispatch} />
      </section>
    </>
  );
}

export default App;

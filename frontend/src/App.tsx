import { useEffect, useState } from "react"
import type { Cake_interface } from "./models/interfaces/Cake.interface"
import { List } from "./components/List/List";
export function App() {
  const [cakes, setCakes] = useState<Cake_interface[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    const fetchCakes = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3000/cakes");
        const data = await response.json();
        console.log(data);
        setCakes(data);
      } catch(err:Error | any) {
        setError(err.message ? err.message : err);
      } finally{
        setLoading(false);
      }
    };
    fetchCakes();
  }, []);
  return (
    <div className="container">
      {/*error != "" ? </ErrorModal>*/}
      {loading ? <h1>Tolt az oldal</h1> : <List cakes={cakes}></List> }
    </div>
  )
}
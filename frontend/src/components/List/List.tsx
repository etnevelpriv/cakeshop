import type { Cake_interface } from "../../models/interfaces/Cake.interface"
import type { List_prop } from "../../models/props/List.prop"

export const List = function(props:List_prop) {
    return(
        <div className="cakes-list">
            {
                props.cakes.map((cake:Cake_interface)=>(
                    <div key={cake.id} className="cake">
                        <div className="cake-header">
                            <strong>{cake.name}</strong>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
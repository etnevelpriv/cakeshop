import type { Cake_type } from "../types/Cake.type";

export interface Cake_interface {
    id:number;
    name:string;
    price:number;
    meret:number;
    fajta: Cake_type;
    lactoseFree:boolean;
}
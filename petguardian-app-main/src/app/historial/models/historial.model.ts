export class Historial {
  constructor(
    public id: number,
    public idMascota: number,
    public mascota: string,
    public especie: string,
    public dueno: string,
    public fecha: string,
    public diagnostico: string,
    public tratamiento: string
  ) {}
}

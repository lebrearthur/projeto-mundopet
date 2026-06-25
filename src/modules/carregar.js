import dayjs from "dayjs";
import { fetchAgendamentoPorDia } from "../services/fetchbyday";
import { mostrarAgendamentos } from "./show";

const selectedDate = document.getElementById("data")

export async function DiaAgendamento() {

    const date = selectedDate.value

    // procura os agendamentos por dia
    const AgendamentoDiario = await fetchAgendamentoPorDia(date)
    console.log(AgendamentoDiario)

    mostrarAgendamentos({AgendamentoDiario})
}
import dayjs from "dayjs"
import { apiConfig } from "./api-config"

export async function fetchAgendamentoPorDia({ date }) {
    try {
        // Faz a requisição
        const response = await fetch(`${apiConfig.baseURL}/agendamentos`)

        //Converte para JSON
        const data = await response.json()
        console.log(data)

        //
        const agendamentoDiario = data.filter((agendamento) => dayjs(date).isSame(agendamento.date, "day"))
        console.log(agendamentoDiario)
    } catch (error) {
        console.log(error)
    }
}
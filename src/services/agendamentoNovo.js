import { apiConfig } from "./api-config.js"

export async function agendamentoNovo({ id, petName, service, name, hour, date }) {
    try {
        await fetch(`${apiConfig.baseURL}/agendamentos`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ id, petName, service, name, hour, date })
        })

        alert("Agendado com sucesso!")

    } catch (error) {
        console.log(error)
        alert("Não foi possível realizar o agendamento, tente novamente mais tarde")
    }
}
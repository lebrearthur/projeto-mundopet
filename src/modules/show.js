import dayjs from "dayjs";

const Manha = document.getElementById("period-morning")
const Tarde = document.getElementById("period-evening")
const Noite = document.getElementById("period-night")

export function mostrarAgendamentos({ agendamentosDiario }) {
    try {
        //mostra os agendamentos do dia

        agendamentosDiario.forEach((agendamento) => {
            const item = createElement('li')
            const info = createElement('div')
            const horario = createElement('h2')
            const nomes = createElement('p')

            // Adiciona o ID ao elemtno
            item.setAtrribute("data-id", agendamento.id)

            // Adiciona a classe ao elemento
            info.classList.add("info flex")

            horario.textContent = agendamento.hour
            nomes.textContent = (`${agendamento.petName} / ${agendamento.name}`)

            // Incrementa os item dentro do info
            info.append(horario, nomes)


            const service = createElement("div")
            const servico = createElement("p")

            servico.textContent = agendamento.service

            service.append(servico)

            const remove_div = createElement("div")
            const remove = createElement("p")

            remove_div.classList.add("remove")

            remove.textContent = "Remover agendamento"

            remove_div.append(remove)

            // Intera tudo na li do respectivo agendamento
            item.append(info, service, remove_div)

            if(hour <= 12) {
                Manha.appendChild(item)
            } else if (hour > 12 && hour <= 17) {
                Tarde.appendChild(item)
            } else if (hour > 17 && hour <= 21) {
                Noite.appendChild(item)
            }
        })


    } catch (error) {
        console.log(error)
    }
}
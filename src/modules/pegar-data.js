import dayjs from "dayjs";
import { agendamentoNovo } from "../services/agendamentoNovo";
import { DiaAgendamento } from "./carregar";


const form = document.querySelector("form")
const nomeSelecionado = document.getElementById("tutor")
const nomePet = document.getElementById("pet")
const serviço = document.getElementById("service")
const horaSelecionada = document.getElementById("hour")
const selectedDate = document.getElementById("date")
const DateFormated = selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD")
const HourFormated = dayjs().format("HH:mm")
const FetchData = document.getElementById("data")

console.log(HourFormated)


// Criar uma função
// Carrega a data atual e atualiza o min para poder agendar
FetchData.value = DateFormated
FetchData.min = DateFormated
selectedDate.value = DateFormated
selectedDate.min = DateFormated
console.log(selectedDate.value)

horaSelecionada.value = dayjs().format("HH:mm")
horaSelecionada.min = dayjs().format("HH:mm")





const Manha = document.getElementById("period-evening")
console.log(Manha)



form.onsubmit = async (event) => {

    try {
        event.preventDefault()

        // Recupera o nome do tutor
        const name = nomeSelecionado.value.trim()

        //Recupera o nome do Pet
        const petName = nomePet.value.trim()

        //Recupera o nome do Serviço
        const service = serviço.value.trim()

        // Recupera a hora
        const hour = horaSelecionada.value

        //Recupera o dia 
        const date = selectedDate.value
        console.log(date)

        // Gera um id
        const id = new Date().getTime().toString()

        console.log(id, hour, name, petName, service)

        // função de adicionar agendamento
        await agendamentoNovo({
            id,
            name,
            petName,
            service,
            hour,
            date,
        })

        // função para atualizar o agendamento
        //atualizarAgendamento

    } catch (error) {
        console.log(error)
    }
}
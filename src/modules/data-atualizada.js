function dataAtualizada(data, hora) {
    const [horaAgendamento] = hora.split(":")
    const HoraPassado = dayjs(data).add(horaAgendamento, "hour").isBefore(dayjs())
}
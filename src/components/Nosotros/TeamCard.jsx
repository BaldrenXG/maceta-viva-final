function TeamCard({ nombre, rol, foto }) {
  return (
    <article className="team-card">
      <img className="team-card__foto" src={foto} alt={`Foto de ${nombre}`} loading="lazy" />
      <h3 className="team-card__name">{nombre}</h3>
      <p className="team-card__role">{rol}</p>
    </article>
  )
}

export default TeamCard

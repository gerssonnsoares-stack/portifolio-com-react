const Projetos = () => {
    const listaProjetos = [
        {
            id: 1,
            nome: "Migração para React",
            descricao: "Transformação de um portfólio estático em uma Single Page Application.",
            link: "#"
        },
        {
            id: 2,
            nome: "Sistema de Informação",
            descricao: "Projeto acadêmico focado em arquitetura para internet.",
            link: "#"
        },
        {
            id: 3,
            nome: "Exploração de Pontos Turísticos",
            descricao: "App informativo sobre belezas de Piripiri, como o Açude Caldeirão.",
            link: "#"
        }
    ];

    return (
        <section className="projetos-section">
            <h2>Meus Projetos</h2>
            <div className="grid-projetos">
                {listaProjetos.map((proj) => (
                    <div key={proj.id} className="card-projeto">
                        <h3>{proj.nome}</h3>
                        <p>{proj.descricao}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projetos;
<!DOCTYPE html>
<html lang="pt-BR">

<head>

    <!-- ===========================
         CONFIGURACOES BASICAS
    ============================ -->

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0">

    <meta
        name="description"
        content="Projeto escolar ficticio de uma ONG dedicada ao apoio de criancas em situacao de vulnerabilidade social.">

    <meta
        name="keywords"
        content="ONG, Projeto Escolar, HTML, CSS, JavaScript, Doacoes, Esperanca">

    <meta
        name="author"
        content="Projeto Escolar">

    <title>Esperanca para o Amanha</title>

    <!-- ===========================
         GOOGLE FONTS
    ============================ -->

    <link rel="preconnect"
          href="https://fonts.googleapis.com">

    <link rel="preconnect"
          href="https://fonts.gstatic.com"
          crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet">

    <!-- ===========================
         FONT AWESOME
    ============================ -->

    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">

    <!-- ===========================
         CSS
    ============================ -->

    <link rel="stylesheet"
          href="style.css">

</head>

<body>

    <!-- ===================================================== -->
    <!-- BOTAO VOLTAR AO TOPO                                 -->
    <!-- ===================================================== -->

    <button
        id="backToTop"
        class="back-to-top"
        aria-label="Voltar ao topo">

        <i class="fa-solid fa-arrow-up"></i>

    </button>

    <!-- ===================================================== -->
    <!-- HEADER                                                -->
    <!-- ===================================================== -->

    <header class="header">

        <div class="container">

            <nav class="navbar">

                <!-- LOGO -->

                <a href="#inicio"
                   class="logo">

                    <i class="fa-solid fa-heart-circle-check"></i>

                    <span>Esperanca para o Amanha</span>

                </a>

                <!-- MENU -->

                <ul
                    class="nav-menu"
                    id="navMenu">

                    <li>

                        <a href="#inicio">

                            Inicio

                        </a>

                    </li>

                    <li>

                        <a href="#quem-somos">

                            Quem Somos

                        </a>

                    </li>

                    <li>

                        <a href="#missao">

                            Missao

                        </a>

                    </li>

                    <li>

                        <a href="#impacto">

                            Impacto

                        </a>

                    </li>

                    <li>

                        <a href="#projetos">

                            Projetos

                        </a>

                    </li>

                    <li>

                        <a href="#galeria">

                            Galeria

                        </a>

                    </li>

                    <li>

                        <a href="#faq">

                            FAQ

                        </a>

                    </li>

                    <li>

                        <a href="#contato">

                            Contato

                        </a>

                    </li>

                </ul>

                <!-- ACOES -->

                <div class="nav-actions">

                    <!-- TEMA -->

                    <button
                        id="themeToggle"
                        class="theme-toggle"
                        aria-label="Alternar tema">

                        <i class="fa-solid fa-moon"></i>

                    </button>

                    <!-- MENU MOBILE -->

                    <button
                        id="menuToggle"
                        class="menu-toggle"
                        aria-label="Abrir menu">

                        <i class="fa-solid fa-bars"></i>

                    </button>

                </div>

            </nav>

        </div>

    </header>

    <!-- ===================================================== -->
    <!-- HERO                                                  -->
    <!-- ===================================================== -->

    <section
        class="hero"
        id="inicio">

        <div class="hero-overlay"></div>

        <div class="container hero-grid">

            <!-- TEXTO -->

            <div class="hero-text">

                <span class="hero-badge">

                    ONG Ficticia | Projeto Escolar

                </span>

                <h1>

                    Pequenas atitudes podem construir um futuro cheio de oportunidades.

                </h1>

                <p>

                    A Esperanca para o Amanha e uma organizacao ficticia criada
                    exclusivamente para um trabalho escolar. Este projeto foi
                    desenvolvido para demonstrar como uma ONG pode apresentar
                    seus objetivos, projetos sociais e formas de colaboracao
                    utilizando tecnologias modernas da Web.

                </p>

                <div class="hero-buttons">

                    <a
                        href="#"
                        class="btn btn-primary">

                        <i class="fa-solid fa-hand-holding-heart"></i>

                        Doe Agora

                    </a>

                    <a
                        href="#quem-somos"
                        class="btn btn-outline">

                        Saiba Mais

                    </a>

                </div>

            </div>

            <!-- IMAGEM -->

            <div class="hero-image">

                <img
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80"
                    alt="Criancas sorrindo">

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- QUEM SOMOS                                            -->
    <!-- ===================================================== -->

    <section
        id="quem-somos"
        class="section about">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Quem Somos

                </span>

                <h2>

                    Inspirando solidariedade atraves da tecnologia e da educacao.

                </h2>

            </div>

            <div class="about-grid">

                <div class="about-image">

                    <img
                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
                        alt="Equipe de voluntarios">

                </div>

                <div class="about-content">

                    <p>

                        A Esperanca para o Amanha representa uma ONG ficticia,
                        criada exclusivamente para fins academicos. Nenhuma
                        arrecadacao real e realizada por este site.

                    </p>

                    <p>

                        Nosso objetivo e demonstrar como o desenvolvimento
                        Front-End pode ser utilizado para criar paginas
                        modernas, acessiveis, responsivas e com uma identidade
                        visual profissional.

                    </p>

                    <p>

                        Os projetos apresentados sao exemplos ilustrativos,
                        inspirados em iniciativas sociais existentes, mostrando
                        como a tecnologia pode comunicar causas importantes de
                        forma clara e envolvente.

                    </p>

                </div>

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- MISSAO                                                -->
    <!-- ===================================================== -->

    <section
        id="missao"
        class="section mission">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Nossa Missao

                </span>

                <h2>

                    Construindo oportunidades para um futuro melhor.

                </h2>

            </div>

            <div class="mission-grid">
                            <article class="mission-card">

                    <div class="mission-icon">

                        <i class="fa-solid fa-book-open"></i>

                    </div>

                    <h3>

                        Educacao

                    </h3>

                    <p>

                        Incentivar o acesso ao conhecimento por meio de reforco
                        escolar, bibliotecas comunitarias, oficinas e atividades
                        educativas que ampliem as oportunidades das criancas.

                    </p>

                </article>

                <article class="mission-card">

                    <div class="mission-icon">

                        <i class="fa-solid fa-utensils"></i>

                    </div>

                    <h3>

                        Alimentacao

                    </h3>

                    <p>

                        Apoiar iniciativas de alimentacao saudavel e distribuicao
                        de cestas e refeicoes em comunidades em situacao de
                        vulnerabilidade social.

                    </p>

                </article>

                <article class="mission-card">

                    <div class="mission-icon">

                        <i class="fa-solid fa-futbol"></i>

                    </div>

                    <h3>

                        Esporte

                    </h3>

                    <p>

                        Estimular a pratica esportiva como ferramenta de inclusao,
                        disciplina, desenvolvimento pessoal e convivencia social.

                    </p>

                </article>

                <article class="mission-card">

                    <div class="mission-icon">

                        <i class="fa-solid fa-palette"></i>

                    </div>

                    <h3>

                        Cultura

                    </h3>

                    <p>

                        Promover oficinas de musica, teatro, pintura, leitura e
                        outras atividades culturais para desenvolver talentos e
                        fortalecer a criatividade.

                    </p>

                </article>

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- COMO AS DOACOES AJUDAM                               -->
    <!-- ===================================================== -->

    <section
        id="impacto"
        class="section impact">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Como as Doacoes Ajudam

                </span>

                <h2>

                    Exemplos ilustrativos de como uma ONG pode transformar vidas.

                </h2>

            </div>

            <div class="impact-grid">

                <article class="impact-card">

                    <i class="fa-solid fa-graduation-cap"></i>

                    <h3>

                        Material Escolar

                    </h3>

                    <p>

                        Mochilas, cadernos, livros, lapis e outros materiais para
                        incentivar o aprendizado.

                    </p>

                </article>

                <article class="impact-card">

                    <i class="fa-solid fa-bowl-food"></i>

                    <h3>

                        Alimentacao

                    </h3>

                    <p>

                        Refeicoes balanceadas e programas de combate a inseguranca
                        alimentar.

                    </p>

                </article>

                <article class="impact-card">

                    <i class="fa-solid fa-kit-medical"></i>

                    <h3>

                        Saude

                    </h3>

                    <p>

                        Campanhas preventivas, atendimento basico e orientacoes
                        para familias.

                    </p>

                </article>

                <article class="impact-card">

                    <i class="fa-solid fa-seedling"></i>

                    <h3>

                        Desenvolvimento

                    </h3>

                    <p>

                        Projetos voltados ao esporte, cultura, cidadania e
                        qualificacao de jovens.

                    </p>

                </article>

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- ESTATISTICAS                                          -->
    <!-- ===================================================== -->

    <section class="statistics">

        <div class="container">

            <div class="stats-grid">

                <div class="stat-item">

                    <h2
                        class="counter"
                        data-target="2500">

                        0

                    </h2>

                    <p>

                        Criancas Atendidas*

                    </p>

                </div>

                <div class="stat-item">

                    <h2
                        class="counter"
                        data-target="120">

                        0

                    </h2>

                    <p>

                        Voluntarios*

                    </p>

                </div>

                <div class="stat-item">

                    <h2
                        class="counter"
                        data-target="38">

                        0

                    </h2>

                    <p>

                        Projetos*

                    </p>

                </div>

                <div class="stat-item">

                    <h2
                        class="counter"
                        data-target="15">

                        0

                    </h2>

                    <p>

                        Comunidades*

                    </p>

                </div>

            </div>

            <p class="stats-note">

                *Todos os numeros apresentados nesta pagina sao ficticios e
                utilizados apenas para demonstracao no projeto escolar.

            </p>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- PROJETOS                                              -->
    <!-- ===================================================== -->

    <section
        id="projetos"
        class="section projects">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Nossos Projetos

                </span>

                <h2>

                    Exemplos de iniciativas sociais ilustrativas.

                </h2>

            </div>

            <div class="projects-grid">

                <article class="project-card">

                    <img
                        src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80"
                        alt="Projeto Educacao">

                    <div class="project-content">

                        <h3>

                            Aprender para Crescer

                        </h3>

                        <p>

                            Oficinas de leitura, reforco escolar e atividades
                            educativas para criancas.

                        </p>

                    </div>

                </article>

                <article class="project-card">

                    <img
                        src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80"
                        alt="Projeto Esporte">

                    <div class="project-content">

                        <h3>

                            Esporte para Todos

                        </h3>

                        <p>

                            Futebol, voleibol, atletismo e recreacao como
                            ferramentas de inclusao social.

                        </p>

                    </div>

                </article>
                    <!-- ===================================================== -->
    <!-- FAQ                                                    -->
    <!-- ===================================================== -->

    <section
        id="faq"
        class="section faq">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Perguntas Frequentes

                </span>

                <h2>

                    Tire suas duvidas sobre este projeto.

                </h2>

            </div>

            <div class="faq-container">

                <details class="faq-item">

                    <summary>

                        Esta ONG existe de verdade?

                    </summary>

                    <p>

                        Nao. Este site foi desenvolvido exclusivamente para fins
                        educacionais e representa uma ONG ficticia.

                    </p>

                </details>

                <details class="faq-item">

                    <summary>

                        Posso fazer uma doacao?

                    </summary>

                    <p>

                        Nao. Todos os botoes de doacao possuem apenas funcao
                        demonstrativa e nao realizam nenhuma transacao.

                    </p>

                </details>

                <details class="faq-item">

                    <summary>

                        As imagens representam projetos reais?

                    </summary>

                    <p>

                        Nao necessariamente. As imagens sao ilustrativas e foram
                        utilizadas apenas para compor o layout do projeto.

                    </p>

                </details>

                <details class="faq-item">

                    <summary>

                        O formulario envia dados?

                    </summary>

                    <p>

                        Nao. O formulario serve apenas para demonstrar a
                        construcao de uma interface moderna utilizando HTML,
                        CSS e JavaScript.

                    </p>

                </details>

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- CONTATO                                                -->
    <!-- ===================================================== -->

    <section
        id="contato"
        class="section contact">

        <div class="container">

            <div class="section-header">

                <span class="section-subtitle">

                    Contato

                </span>

                <h2>

                    Entre em contato conosco.

                </h2>

                <p>

                    Este formulario e apenas ilustrativo. Nenhuma informacao
                    sera enviada ou armazenada.

                </p>

            </div>

            <div class="contact-wrapper">

                <form
                    id="contactForm"
                    class="contact-form">

                    <div class="input-group">

                        <label for="nome">

                            Nome

                        </label>

                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Digite seu nome"
                            required>

                    </div>

                    <div class="input-group">

                        <label for="email">

                            E-mail

                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Digite seu e-mail"
                            required>

                    </div>

                    <div class="input-group">

                        <label for="assunto">

                            Assunto

                        </label>

                        <input
                            type="text"
                            id="assunto"
                            name="assunto"
                            placeholder="Digite o assunto">

                    </div>

                    <div class="input-group">

                        <label for="mensagem">

                            Mensagem

                        </label>

                        <textarea
                            id="mensagem"
                            name="mensagem"
                            rows="6"
                            placeholder="Escreva sua mensagem..."
                            required></textarea>

                    </div>

                    <button
                        type="submit"
                        class="btn btn-primary">

                        <i class="fa-solid fa-paper-plane"></i>

                        Enviar Mensagem

                    </button>

                </form>

                <div class="contact-info">

                    <div class="info-card">

                        <i class="fa-solid fa-location-dot"></i>

                        <h3>

                            Endereco

                        </h3>

                        <p>

                            Cidade Exemplo - Brasil

                        </p>

                    </div>

                    <div class="info-card">

                        <i class="fa-solid fa-phone"></i>

                        <h3>

                            Telefone

                        </h3>

                        <p>

                            (00) 0000-0000

                        </p>

                    </div>

                    <div class="info-card">

                        <i class="fa-solid fa-envelope"></i>

                        <h3>

                            E-mail

                        </h3>

                        <p>

                            contato@esperancaparaoamanha.org

                        </p>

                    </div>

                    <div class="info-card">

                        <i class="fa-solid fa-clock"></i>

                        <h3>

                            Atendimento

                        </h3>

                        <p>

                            Segunda a Sexta<br>
                            08:00 as 18:00

                        </p>

                    </div>

                </div>

            </div>

        </div>

    </section>

    <!-- ===================================================== -->
    <!-- RODAPE                                                 -->
    <!-- ===================================================== -->

    <footer class="footer">

        <div class="container">

            <div class="footer-grid">

                <div class="footer-column">

                    <h3>

                        Esperanca para o Amanha

                    </h3>

                    <p>

                        Projeto escolar ficticio desenvolvido para demonstrar
                        tecnicas modernas de desenvolvimento Front-End.

                    </p>

                </div>

                <div class="footer-column">

                    <h4>

                        Navegacao

                    </h4>

                    <ul>

                        <li><a href="#inicio">Inicio</a></li>

                        <li><a href="#quem-somos">Quem Somos</a></li>

                        <li><a href="#missao">Missao</a></li>

                        <li><a href="#projetos">Projetos</a></li>

                        <li><a href="#contato">Contato</a></li>

                    </ul>

                </div>

                <div class="footer-column">

                    <h4>

                        Redes Sociais

                    </h4>

                    <div class="social-links">

                        <a href="#"><i class="fa-brands fa-facebook-f"></i></a>

                        <a href="#"><i class="fa-brands fa-instagram"></i></a>

                        <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>

                        <a href="#"><i class="fa-brands fa-youtube"></i></a>

                    </div>

                </div>

                <div class="footer-column">

                    <h4>

                        Aviso

                    </h4>

                    <p>

                        Este site nao recebe doacoes reais. Todo o conteudo foi
                        criado exclusivamente para fins educacionais.

                    </p>

                </div>

            </div>

            <div class="footer-bottom">

                <p>

                    © 2026 Esperanca para o Amanha - Projeto Escolar Ficticio.
                    Todos os direitos reservados.

                </p>

            </div>

        </div>

    </footer>

    <!-- ===================================================== -->
    <!-- JAVASCRIPT                                             -->
    <!-- ===================================================== -->

    <script src="script.js"></script>

</body>

</html>
/* ==========================================================
   ACADEMIA PYTHON
   MÓDULO: PANTALLA DE INICIO
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.HOME = {

  render: function () {

    const app = document.getElementById("app");

    if (!app) {

      console.error(
        "No se encontró el contenedor principal."
      );

      return;

    }


    app.innerHTML = `

      <div class="app-container">

        <header class="main-header">

          <div class="header-content">

            <div class="brand">

              <div class="brand-icon">
                Py
              </div>

              <div class="brand-name">
                Academia Python
              </div>

            </div>


          </div>

        </header>


        <main class="main-content">


          <!-- PORTADA -->

          <section class="home-hero">

            <div class="hero-content">

              <span class="hero-label">
                TU AVENTURA COMIENZA AQUÍ
              </span>

              <h1>

                Aprende a programar

                <span>con Python</span>

              </h1>

              <p class="hero-description">

                Descubre el mundo de la programación
                construyendo algoritmos mediante bloques
                y aprendiendo a comprender el código Python.

              </p>

              <div class="hero-actions">

                <button
                  class="btn btn-primary"
                  id="start-button"
                >
                  Comenzar aprendizaje
                </button>

                </button>

              </div>

            </div>


            <div class="hero-visual">

              <div class="code-card">

                <div class="code-card-header">

                  <div class="code-dots">

                    <span></span>
                    <span></span>
                    <span></span>

                  </div>

                  <span>mi_programa.py</span>

                </div>


                <div class="code-card-body">

                  <p>

                    <span class="code-purple">
                      nombre
                    </span>

                    =

                    <span class="code-green">
                      "Estudiante"
                    </span>

                  </p>


                  <p>

                    <span class="code-blue">
                      print
                    </span>

                    (<span class="code-green">"Hola, "</span>
                    + nombre)

                  </p>


                  <br>


                  <div class="code-result">

                    <span>RESULTADO</span>

                    <strong>
                      Hola, Estudiante
                    </strong>

                  </div>

                </div>

              </div>

            </div>

          </section>


          <!-- CARACTERÍSTICAS -->

          <section
            class="home-features"
            id="features-section"
          >

            <div class="section-heading">

              <span class="section-label">
                APRENDE HACIENDO
              </span>

              <h2>
                Tu camino hacia la programación
              </h2>

              <p>
                Aprende paso a paso, practica y desarrolla
                tu pensamiento computacional.
              </p>

            </div>


            <div class="features-grid">


              <article class="card feature-card">

                <div class="feature-icon feature-blue">
                  🧩
                </div>

                <h3>
                  Programa con bloques
                </h3>

                <p>
                  Construye algoritmos conectando
                  instrucciones visuales.
                </p>

              </article>


              <article class="card feature-card">

                <div class="feature-icon feature-purple">
                  🐍
                </div>

                <h3>
                  Descubre Python
                </h3>

                <p>
                  Observa cómo tus bloques se convierten
                  en código real.
                </p>

              </article>


              <article class="card feature-card">

                <div class="feature-icon feature-green">
                  🚀
                </div>

                <h3>
                  Supera desafíos
                </h3>

                <p>
                  Resuelve retos y avanza
                  a tu propio ritmo.
                </p>

              </article>


            </div>

          </section>




        </main>


        <footer class="main-footer">

          <p>
            Academia Python · Plataforma educativa
          </p>

          <p>
            Versión ${window.ACADEMIA.CONFIG.version}
          </p>

        </footer>

      </div>

    `;


    /* ==============================================
       EVENTOS
       ============================================== */

    const startButton =
      document.getElementById("start-button");




    startButton.addEventListener("click", function () {

      window.ACADEMIA.APP.goTopics();

    });


    aboutButton.addEventListener("click", function () {

      const section =
        document.getElementById("features-section");

      if (section) {

        section.scrollIntoView({

          behavior: "smooth",

          block: "start"

        });

      }

    });

  }

};
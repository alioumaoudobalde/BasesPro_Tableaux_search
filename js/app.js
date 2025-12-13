
// Génération des exercices
$(document).ready(function () {
  const container = $("#exercices-container");

  exercices.forEach((exercice, index) => {
    const exerciceHtml = `
                    <div class="exercise" id="exercice-${exercice.numero}">
                        <h2>Exercice ${exercice.numero}</h2>
                        <p>${exercice.enonce}</p>
                        <button class="btn correction-trigger" data-exercice="${exercice.numero}">Voir correction</button>
                        
                        <div class="correction-content" id="correction-${exercice.numero}">
                            <pre class="code-block">${exercice.correction}</pre>
                        </div>
                    </div>
                `;

    container.append(exerciceHtml);
  });

  // Gestion des clics avec votre code amélioré 
  let currentExercise = null;

  $(".correction-trigger").click(function () {
    currentExercise = $(this).closest(".exercise");
    $("#verificationModal").fadeIn(300);
  });

  $("#btnYes").click(function () {
    $("#verificationModal").fadeOut(300);
    const correctionDiv = currentExercise.find(".correction-content");

    correctionDiv.prepend(
      "<div class=\"message message-success\">✓ Merci d'avoir essayé ! C'est la meilleure approche pour progresser.</div>"
    );
    correctionDiv.slideDown(500);

    currentExercise
      .find(".correction-trigger")
      .text("Masquer la correction")
      .off("click")
      .click(function () {
        correctionDiv.slideUp(500);
        $(this)
          .text("Voir la correction")
          .off("click")
          .click(function () {
            currentExercise = $(this).closest(".exercise");
            $("#verificationModal").fadeIn(300);
          });
      });
  });

  $("#btnNo").click(function () {
    $("#verificationModal").fadeOut(300);
    const correctionDiv = currentExercise.find(".correction-content");

    correctionDiv.html(
      "<div class=\"message message-warning\">⚠️ Veuillez d'abord essayer, s'il vous plaît ! C'est comme ça que vous pouvez avancer rapidement.</div>"
    );
    correctionDiv.slideDown(500);

    setTimeout(function () {
      correctionDiv.slideUp(500);
    }, 3000);
  });

  $(window).click(function (e) {
    if ($(e.target).is("#verificationModal")) {
      $("#verificationModal").fadeOut(300);
    }
  });

 
(function () {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    const SHOW_AFTER = 200;

    const toggle = () => {
        if (window.scrollY > SHOW_AFTER) btn.classList.add('visible');
        else btn.classList.remove('visible');
    };

    // Initial state + listener
    toggle();
    window.addEventListener('scroll', toggle);

    // Smooth scroll with fallback
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // fallback simple
            let pos = window.pageYOffset;
            const step = () => {
                pos -= Math.max(10, pos / 10);
                window.scrollTo(0, pos);
                if (pos > 0) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        }
    });
})();
});


    const perguntas = [
      [
        "Qual a extensão de arquivos JavaScript?",
        "A) .js",
        "B) .java",
        "C) .py",
        "A"
      ],
      [
        "Qual tag HTML usada para links?",
        "A) <img>",
        "B) <a>",
        "C) <link>",
        "B"
      ],
      [
        "Qual método exibe mensagens no console?",
        "A) console.log()",
        "B) alert()",
        "C) prompt()",
        "A"
      ],
      [
        "Qual símbolo inicia comentários de linha no JS?",
        "A) <!-- -->",
        "B) //",
        "C) ##",
        "B"
      ]
    ];

    document.getElementById('start').addEventListener('click', function () {
      let pontos = 0;
      const respostas = [];

      for (let i = 0; i < perguntas.length; i++) {
        const p = perguntas[i];
      const texto =
          p[0] +
          "\n" +
          p[1] +
          "\n" +
          p[2] +
          "\n" +
          p[3] +
          "\n\nDigite A, B ou C:";

        let r = prompt(texto);
        if (!r) r = ""; // se cancelar ou vazio
        r = r.trim().toUpperCase();
        respostas.push(r);
        if (r === p[4]) pontos++;
      }

      
    console.clear();
      console.log("=== Resultado ===");
      console.log("Pontuação:", pontos, "/", perguntas.length);
      console.log("\nGabarito:");
      for (let i = 0; i < perguntas.length; i++) {
        console.log(
          i + 1 + ") Correta: " + perguntas[i][4] + " | Sua resposta: " + (respostas[i] || "(vazio)")
        );
      }

    alert(
        "Pontuação: " +
          pontos +
          " de " +
          perguntas.length +
          ".\nVeja o gabarito no console (F12)."
      );
    });

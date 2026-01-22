document.getElementById('diabetesForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Captura dos valores dos inputs
    const age = parseInt(document.getElementById('age').value);
    const bmi = parseFloat(document.getElementById('bmi').value);
    const glucose = parseFloat(document.getElementById('glucose').value);
    const bloodPressure = parseFloat(document.getElementById('bloodPressure').value);

    // Seleção dos elementos de interface
    const resultContainer = document.getElementById('resultContainer');
    const resultContent = document.getElementById('resultContent');

    // Lógica de Predição (Sistema de Pontuação de Risco Simplificado)
    let riskScore = 0;

    // 1. Avaliação de Glicose (Fator de maior peso)
    if (glucose >= 126) riskScore += 50; // Nível diabético
    else if (glucose >= 100) riskScore += 20; // Pré-diabético

    // 2. Avaliação de IMC
    if (bmi >= 30) riskScore += 20; // Obesidade
    else if (bmi >= 25) riskScore += 10; // Sobrepeso

    // 3. Avaliação de Idade
    if (age >= 45) riskScore += 15;
    else if (age >= 35) riskScore += 5;

    // 4. Avaliação de Pressão Arterial (Diastólica)
    if (bloodPressure >= 90) riskScore += 15;
    else if (bloodPressure >= 80) riskScore += 5;

    // Determinação da classificação
    let classification = "";
    let alertClass = "";
    let message = "";

    if (riskScore >= 50) {
        classification = "Risco Elevado";
        alertClass = "risk-high";
        message = "Seus níveis indicam uma alta probabilidade. É essencial procurar um médico para exames laboratoriais.";
    } else if (riskScore >= 20) {
        classification = "Risco Moderado";
        alertClass = "risk-medium";
        message = "Existem fatores de atenção presentes. Recomenda-se melhorar hábitos alimentares e consultar um profissional.";
    } else {
        classification = "Risco Baixo";
        alertClass = "risk-low";
        message = "Seus indicadores estão dentro de uma faixa considerada saudável no momento.";
    }

    // Exibição do Resultado
    resultContent.innerHTML = `
        <div class="result-card ${alertClass}">
            <h4>${classification}</h4>
            <p>${message}</p>
        </div>
    `;

    // Mostra o container com animação
    resultContainer.classList.remove('hidden');
    
    // Rolar suavemente para o resultado (bom para mobile)
    resultContainer.scrollIntoView({ behavior: 'smooth' });
});
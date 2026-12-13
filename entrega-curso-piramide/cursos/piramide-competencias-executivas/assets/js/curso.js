(function () {
  'use strict';

  const COURSE_ID = 'piramide-competencias-executivas-001';
  const STORAGE_KEY = `euplus.course.${COURSE_ID}.v1`;
  const competencies = [
    ['operacional', 'Excelência de execução', 'Entrego com qualidade e consistência.'],
    ['operacional', 'Disciplina de processos', 'Torno o trabalho mais confiável e menos dependente de improviso.'],
    ['operacional', 'Solução de problemas', 'Investigo causas e corrijo problemas sem apenas tratar sintomas.'],
    ['tatico', 'Planejamento e priorização', 'Transformo objetivos em prioridades e decisões de curto e médio prazo.'],
    ['tatico', 'Gestão por indicadores', 'Acompanho sinais úteis e tomo decisões a partir deles.'],
    ['tatico', 'Desenvolvimento de pessoas', 'Delego, dou feedback e aumento a capacidade da equipe.'],
    ['estrategico', 'Pensamento sistêmico', 'Considero interdependências, efeitos de segunda ordem e o contexto.'],
    ['estrategico', 'Escolhas sob incerteza', 'Explicito alternativas, riscos, renúncias e critérios de decisão.'],
    ['estrategico', 'Influência executiva', 'Mobilizo stakeholders em torno de uma direção sem depender apenas do cargo.']
  ];
  const quiz = [
    { q: 'O que diferencia principalmente os níveis da pirâmide?', o: ['O valor pessoal de quem atua', 'O cargo formal ocupado', 'Escopo, horizonte, interdependência e tipo de decisão', 'A quantidade de horas trabalhadas'], a: 2, e: 'A pirâmide observa a natureza da responsabilidade, não o valor da pessoa ou apenas o cargo.' },
    { q: 'Uma resposta tática para uma área dependente do gestor é:', o: ['O gestor refazer tudo', 'Criar alçadas, prioridades, indicadores e desenvolvimento', 'Eliminar todos os processos', 'Esperar que o problema desapareça'], a: 1, e: 'O tático cria capacidade por meio de coordenação, pessoas, recursos e acompanhamento.' },
    { q: 'Atuação estratégica exige principalmente:', o: ['Executar cada detalhe pessoalmente', 'Escolher sob contexto, incerteza e interesses interdependentes', 'Evitar decisões até ter certeza total', 'Concentrar toda comunicação no próprio cargo'], a: 1, e: 'A estratégia envolve escolhas, consequências, contexto e mobilização.' },
    { q: 'Qual evidência sugere ampliação de escopo?', o: ['A pessoa trabalha mais horas', 'A pessoa conhece todos os detalhes', 'Resultados se mantêm enquanto processos, pessoas e decisões se tornam mais distribuídos', 'A pessoa participa de todas as reuniões'], a: 2, e: 'A ampliação aparece quando a pessoa cria capacidade e sustenta resultados além da própria execução.' },
    { q: 'A frase mais adequada sobre a pirâmide é:', o: ['O estratégico é sempre superior ao operacional', 'Cada pessoa pertence a um único nível', 'Os níveis são lentes de atuação e podem coexistir', 'O operacional deixa de ser importante no nível estratégico'], a: 2, e: 'Os três níveis coexistem; a questão é qual escopo está sendo sustentado em cada situação.' }
  ];

  function read() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; } }
  function write(state) { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function setText(id, value) { const el = document.getElementById(id); if (el) el.textContent = value; }
  function showFeedback(id, message, ok) { const el = document.getElementById(id); if (!el) return; el.hidden = false; el.textContent = message; el.className = `feedback ${ok ? 'ok' : 'error'}`; }

  function setupAssessment() {
    const container = document.getElementById('assessmentItems');
    if (!container) return;
    const isFinal = new URLSearchParams(location.search).get('t') === '2';
    const state = read();
    const saved = state.assessments?.[isFinal ? 'final' : 'initial'] || {};
    setText('assessmentKicker', isFinal ? 'AUTOAVALIAÇÃO FINAL' : 'AUTOAVALIAÇÃO INICIAL');
    setText('assessmentTitle', isFinal ? 'O que mudou na sua prática?' : 'Como você atua hoje?');
    container.innerHTML = competencies.map(([level, name, prompt], index) => `<fieldset class="assessment-item"><legend><span class="level-label ${level}">${level.toUpperCase()}</span><strong>${index + 1}. ${name}</strong><small>${prompt}</small></legend><div class="scale">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="c${index}" value="${n}" ${Number(saved[index]) === n ? 'checked' : ''}><span>${n}</span><small>${['Ainda não', 'Com apoio', 'Às vezes', 'Com frequência', 'Consigo explicar'][n - 1]}</small></label>`).join('')}</div></fieldset>`).join('');
    document.getElementById('assessmentForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const values = competencies.map((_, index) => Number(document.querySelector(`input[name="c${index}"]:checked`)?.value || 0));
      if (values.some((value) => !value)) { showFeedback('assessmentResult', 'Responda todos os itens antes de registrar.', false); document.getElementById('assessmentResult').hidden = false; return; }
      const next = read(); next.assessments = next.assessments || {}; next.assessments[isFinal ? 'final' : 'initial'] = values; write(next);
      const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
      const byLevel = ['operacional', 'tatico', 'estrategico'].map((level) => { const indexes = competencies.map((item, i) => item[0] === level ? i : -1).filter((i) => i >= 0); return `${level}: ${(indexes.reduce((sum, i) => sum + values[i], 0) / indexes.length).toFixed(1)}`; }).join(' · ');
      const result = document.getElementById('assessmentResult'); result.hidden = false; result.className = 'result-card'; result.innerHTML = `<h2>Registro concluído</h2><p>Sua média de autorrelato foi <strong>${avg.toFixed(1)} de 5</strong>.</p><p>${byLevel}</p><p>Use o resultado para escolher uma prática. Ele descreve sua percepção neste momento e não substitui evidências contextualizadas.</p><p><a class="button secondary" href="../modulos/modulo1.html">Ir para o Módulo 1 →</a></p>`; result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function setupModule() {
    const quizContainer = document.getElementById('quizItems');
    if (!quizContainer) return;
    const state = read();
    const savedPractice = state.modules?.['1']?.practice || '';
    const practice = document.getElementById('practiceText');
    if (practice) { practice.value = savedPractice; practice.addEventListener('input', () => { const next = read(); next.modules = next.modules || {}; next.modules['1'] = { ...(next.modules['1'] || {}), practice: practice.value }; write(next); setText('practiceStatus', 'Rascunho salvo neste navegador.'); }); }
    document.querySelectorAll('.scenario-options button').forEach((button) => button.addEventListener('click', () => { const ok = button.dataset.answer === 'right'; showFeedback('scenarioFeedback', ok ? 'Boa leitura. Essa resposta cria capacidade de área, em vez de ampliar a dependência da gerente.' : 'Essa resposta resolve o efeito imediato, mas mantém a dependência individual. Procure uma resposta que crie capacidade.', ok); }));
    document.querySelectorAll('input[name="case"]').forEach((input) => input.addEventListener('change', () => { const ok = input.value === 'c'; showFeedback('caseFeedback', ok ? 'Correto. A evidência é a sustentação do resultado por meio de capacidade distribuída.' : 'Ainda não. A questão pede evidência de ampliação de escopo, não apenas esforço ou documentação.', ok); const next = read(); next.modules = next.modules || {}; next.modules['1'] = { ...(next.modules['1'] || {}), caseCorrect: ok }; write(next); }));
    quizContainer.innerHTML = quiz.map((item, index) => `<fieldset class="quiz-item"><legend>${index + 1}. ${item.q}</legend>${item.o.map((option, optionIndex) => `<label><input type="radio" name="q${index}" value="${optionIndex}"><span>${option}</span></label>`).join('')}<p id="feedback-${index}" class="feedback" hidden></p></fieldset>`).join('');
    document.getElementById('quizSubmit').addEventListener('click', () => {
      let score = 0;
      quiz.forEach((item, index) => { const choice = Number(document.querySelector(`input[name="q${index}"]:checked`)?.value ?? -1); const ok = choice === item.a; if (ok) score += 1; showFeedback(`feedback-${index}`, `${ok ? 'Correto.' : 'Revise.'} ${item.e}`, ok); });
      const current = read(); const moduleState = { ...(current.modules?.['1'] || {}), quizScore: score, caseCorrect: Boolean(current.modules?.['1']?.caseCorrect), practice: practice?.value || '' }; const complete = score >= 3 && moduleState.caseCorrect && moduleState.practice.trim().length >= 30; current.modules = current.modules || {}; current.modules['1'] = { ...moduleState, complete, completedAt: complete ? new Date().toISOString() : '' }; write(current);
      showFeedback('quizStatus', complete ? 'Módulo concluído. Você combinou conhecimento, caso aplicado e prática escrita.' : `Resultado: ${score}/5. Para concluir, acerte pelo menos 3 questões, responda corretamente o caso e escreva uma prática com pelo menos 30 caracteres.`, complete); updateHomeProgress();
    });
  }

  function updateHomeProgress() { const progress = read().modules?.['1']?.complete === true; const bar = document.getElementById('progressBar'); if (bar) bar.style.width = progress ? '100%' : '0%'; setText('progressText', progress ? '1 de 1 módulo concluído' : '0 de 1 módulo concluído'); setText('progressStatus', progress ? 'Módulo 1 concluído. Os próximos módulos serão liberados após revisão.' : 'Comece pela autoavaliação para registrar sua percepção inicial.'); }
  document.addEventListener('DOMContentLoaded', () => { setupAssessment(); setupModule(); updateHomeProgress(); });
})();

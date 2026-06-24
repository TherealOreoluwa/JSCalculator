/**
 * EQ Engine – scoring and result generation.
 *
 * Takes the raw answers array and produces:
 *   - Per-category scores (percentage 0–100)
 *   - Overall EQ score (weighted average)
 *   - Score label and description
 *   - Personalized insights (strengths + growth areas)
 */

var EQEngine = (function () {
  'use strict';

  var LABELS = [
    { min: 0,  max: 25,  label: 'Developing',    desc: 'Your emotional intelligence is at an early stage. With intentional practice, you can make significant progress in understanding and managing emotions.' },
    { min: 26, max: 50,  label: 'Emerging',       desc: 'You have a foundational awareness of emotions. Focusing on self-reflection and active listening will help you grow further.' },
    { min: 51, max: 70,  label: 'Competent',      desc: 'You demonstrate solid emotional intelligence. You handle most emotional situations well and can build on this strong foundation.' },
    { min: 71, max: 85,  label: 'Proficient',     desc: 'You show strong emotional intelligence across multiple areas. You navigate complex emotional situations with skill and sensitivity.' },
    { min: 86, max: 100, label: 'Exceptional',    desc: 'Your emotional intelligence is outstanding. You excel at understanding, managing, and leveraging emotions in yourself and others.' },
  ];

  function getLabel(score) {
    for (var i = 0; i < LABELS.length; i++) {
      if (score >= LABELS[i].min && score <= LABELS[i].max) return LABELS[i];
    }
    return LABELS[LABELS.length - 1];
  }

  /**
   * Calculate results from answers.
   * @param {Array} answers - Array of { questionIndex, value } objects.
   * @param {Array} questions - The EQ_QUESTIONS array.
   * @param {Array} categories - The EQ_CATEGORIES array.
   * @returns {Object} Results object.
   */
  function calculateResults(answers, questions, categories) {
    // Group scores by category
    var catScores = {};
    categories.forEach(function (cat) {
      catScores[cat.id] = { total: 0, count: 0, max: 0 };
    });

    answers.forEach(function (ans) {
      var q = questions[ans.questionIndex];
      if (!q) return;
      catScores[q.category].total += ans.value;
      catScores[q.category].count += 1;
      catScores[q.category].max += 5;
    });

    // Per-category percentage
    var categoryResults = categories.map(function (cat) {
      var s = catScores[cat.id];
      var pct = s.max > 0 ? Math.round((s.total / s.max) * 100) : 0;
      return {
        id: cat.id,
        name: cat.name,
        color: cat.color,
        icon: cat.icon,
        description: cat.description,
        score: pct,
        label: getLabel(pct),
      };
    });

    // Overall score = average of category percentages
    var sum = 0;
    categoryResults.forEach(function (c) { sum += c.score; });
    var overall = Math.round(sum / categoryResults.length);
    var overallLabel = getLabel(overall);

    // Insights: top 2 strengths + top 2 growth areas
    var sorted = categoryResults.slice().sort(function (a, b) { return b.score - a.score; });
    var strengths = sorted.slice(0, 2);
    var growth = sorted.slice(-2).reverse();

    var insights = [];
    strengths.forEach(function (s) {
      insights.push({
        type: 'strength',
        icon: '💪',
        title: s.name + ' is a strength',
        text: 'You scored ' + s.score + '% in ' + s.name + '. ' + s.description,
      });
    });
    growth.forEach(function (g) {
      insights.push({
        type: 'growth',
        icon: '🌱',
        title: g.name + ' has room for growth',
        text: 'You scored ' + g.score + '% in ' + g.name + '. ' + g.description,
      });
    });

    return {
      overall: overall,
      overallLabel: overallLabel,
      categories: categoryResults,
      insights: insights,
    };
  }

  return { calculateResults: calculateResults };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EQEngine;
}

// Temporary test file for CodePeel PR generation & credit deduction verification
class ScoreCalculator {
  static double averageScore(List<int> scores) {
    int total = 0;
    for (final s in scores) {
      total += s;
    }
    // Intentional bug: division by zero when scores is empty
    return total / scores.length;
  }
}

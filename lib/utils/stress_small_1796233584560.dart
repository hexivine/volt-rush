class StressSmall {
  static double avg(List<int> nums) {
    int sum = 0;
    for (final n in nums) sum += n;
    if (nums.isEmpty) return 0.0;
    return sum / nums.length;
  }
}
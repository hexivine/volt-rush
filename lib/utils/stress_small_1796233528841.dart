class StressSmall {
  static double avg(List<int> nums) {
    int sum = 0;
    for (final n in nums) sum += n;
    return sum / nums.length;
  }
}

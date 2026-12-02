class StressSmall {
  const StressSmall._();

  /// Returns the arithmetic mean of [nums].
  ///
  /// Throws an [ArgumentError] when [nums] is empty.
  static double avg(List<int> nums) {
    if (nums.isEmpty) {
      throw ArgumentError.value(nums, 'nums', 'List must not be empty');
    }
    var sum = 0;
    for (final n in nums) {
      sum += n;
    }
    return sum / nums.length;
  }
}
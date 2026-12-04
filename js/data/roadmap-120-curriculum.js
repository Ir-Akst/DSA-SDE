/**
 * AlgoRecall — 120-Day Dual-Stream Curriculum Data
 * Preserves the exact 120-day topic progression while ordering questions in pedagogical solving sequence.
 *
 * Contains:
 *   1. PEDAGOGICAL_120 (120 Days Sequential Pedagogical Track for track: 'pedagogical_120')
 *   2. STREAM_A (120 Days Deep Learning Track for dual-stream mode)
 *   3. STREAM_B (120 Days Foundation Revision Track for dual-stream mode)
 *   4. TAXONOMY_AUDIT (Curriculum Taxonomy)
 *
 * Buffer days: calendar positions 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88.
 * Final phase: days 91-120.
 */

(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.RoadmapCurriculumData = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CURRICULUM_ORDER_VERSION = 2;
  const BUFFER_CALENDAR_DAYS = new Set([8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88]);

  const EXACT_PEDAGOGICAL_120 = [
  {
    "dayNumber": 1,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Language Basics & Syntax",
    "objectives": "Master Basics & Math: Language Basics & Syntax through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-363-user-input-output-data-types",
      "prob-364-if-else-statements",
      "prob-365-switch-case-statements",
      "prob-366-pass-by-reference-and-pass-by-value",
      "prob-367-while-loops-for-loops-syntax"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 2,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Basic Math & Number Theory",
    "objectives": "Master Basics & Math: Basic Math & Number Theory through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-1-count-digits",
      "prob-2-reverse-a-number",
      "prob-3-check-palindrome-number",
      "prob-4-gcd-or-hcf-euclidean-algorithm",
      "prob-5-armstrong-numbers"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 3,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Basic Math & Number Theory & Basic Recursion",
    "objectives": "Master Basics & Math: Basic Math & Number Theory & Basic Recursion through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-6-print-all-divisors-of-a-given-number",
      "prob-7-check-for-prime",
      "prob-8-print-1-to-n-without-loop-recursion",
      "prob-9-sum-of-first-n-numbers"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 4,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Basic Recursion",
    "objectives": "Master Basics & Math: Basic Recursion through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-10-factorial-of-n-numbers",
      "prob-11-reverse-an-array",
      "prob-12-check-if-a-string-is-palindrome",
      "prob-13-fibonacci-number"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 5,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Basic Hashing & Pattern Printing",
    "objectives": "Master Basics & Math: Basic Hashing & Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-14-count-frequency-of-array-elements",
      "prob-15-find-highest-and-lowest-frequency-elements",
      "prob-306-pattern-1-rectangular-star-pattern",
      "prob-307-pattern-2-right-angled-triangle-pattern"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 6,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Pattern Printing",
    "objectives": "Master Basics & Math: Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-308-pattern-3-right-angled-number-pyramid",
      "prob-309-pattern-4-right-angled-number-pyramid-ii",
      "prob-310-pattern-5-inverted-right-pyramid",
      "prob-311-pattern-6-inverted-numbered-right-pyramid"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 7,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Pattern Printing",
    "objectives": "Master Basics & Math: Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-312-pattern-7-star-pyramid",
      "prob-313-pattern-8-inverted-star-pyramid",
      "prob-314-pattern-9-diamond-star-pattern",
      "prob-315-pattern-10-half-diamond-star-pattern"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 8,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Pattern Printing",
    "objectives": "Master Basics & Math: Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-316-pattern-11-binary-number-triangle-pattern",
      "prob-317-pattern-12-number-crown-pattern",
      "prob-318-pattern-13-increasing-number-triangle",
      "prob-319-pattern-14-increasing-letter-triangle"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 9,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Pattern Printing",
    "objectives": "Master Basics & Math: Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-320-pattern-15-reverse-letter-triangle",
      "prob-321-pattern-16-alpha-ramp-pattern",
      "prob-322-pattern-17-alpha-pyramid-pattern",
      "prob-323-pattern-18-alpha-triangle-pattern"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 10,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Basics & Math",
    "subtopic": "Pattern Printing",
    "objectives": "Master Basics & Math: Pattern Printing through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-324-pattern-19-symmetric-void-pattern",
      "prob-325-pattern-20-symmetric-butterfly-pattern",
      "prob-326-pattern-21-hollow-rectangle-pattern",
      "prob-327-pattern-22-the-number-pattern-matrix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 70
  },
  {
    "dayNumber": 11,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sorting",
    "subtopic": "Elementary Sorts",
    "objectives": "Master Sorting: Elementary Sorts through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-16-selection-sort",
      "prob-17-bubble-sort",
      "prob-18-insertion-sort",
      "prob-328-recursive-bubble-sort",
      "prob-329-recursive-insertion-sort"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 12,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sorting",
    "subtopic": "Advanced Sorts & Non-Comparison & Special Sorts",
    "objectives": "Master Sorting: Advanced Sorts & Non-Comparison & Special Sorts through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-434-counting-sort",
      "prob-439-sort-array-by-parity-ii",
      "prob-19-merge-sort",
      "prob-20-quick-sort"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 13,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sorting",
    "subtopic": "Non-Comparison & Special Sorts",
    "objectives": "Master Sorting: Non-Comparison & Special Sorts through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-435-radix-sort",
      "prob-436-bucket-sort",
      "prob-437-wiggle-sort-ii",
      "prob-438-minimum-swaps-to-sort-an-array"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 14,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Easy Array Operations",
    "objectives": "Master Arrays & Hashing: Easy Array Operations through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-21-largest-element-in-an-array",
      "prob-22-second-largest-and-second-smallest",
      "prob-27-linear-search",
      "prob-23-check-if-array-is-sorted-and-rotated"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 15,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Easy Array Operations",
    "objectives": "Master Arrays & Hashing: Easy Array Operations through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-24-remove-duplicates-from-sorted-array",
      "prob-370-left-rotate-an-array-by-one",
      "prob-26-move-zeroes-to-end",
      "prob-28-union-of-two-sorted-arrays"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 16,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Easy Array Operations",
    "objectives": "Master Arrays & Hashing: Easy Array Operations through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-29-find-missing-number",
      "prob-30-max-consecutive-ones",
      "prob-31-single-number-find-element-appearing-once",
      "prob-368-count-frequency-of-elements-in-array"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 17,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Easy Array Operations & Medium Array & Subarrays",
    "objectives": "Master Arrays & Hashing: Easy Array Operations & Medium Array & Subarrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-369-find-highest-lowest-frequency-element",
      "prob-34-two-sum",
      "prob-36-majority-element-n-2",
      "prob-39-best-time-to-buy-and-sell-stock"
    ],
    "targetCount": 4,
    "estimatedMinutes": 70
  },
  {
    "dayNumber": 18,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Medium Array & Subarrays",
    "objectives": "Master Arrays & Hashing: Medium Array & Subarrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-42-leaders-in-an-array",
      "prob-48-pascal-s-triangle",
      "prob-25-rotate-array-by-k-elements-left-right",
      "prob-35-sort-colors-0s-1s-2s"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 19,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Medium Array & Subarrays",
    "objectives": "Master Arrays & Hashing: Medium Array & Subarrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-32-longest-subarray-with-sum-k-positives",
      "prob-33-longest-subarray-with-sum-k-positives-negatives",
      "prob-37-maximum-subarray-kadane-s-algorithm",
      "prob-38-print-maximum-subarray-sum-subarray"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 20,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Medium Array & Subarrays",
    "objectives": "Master Arrays & Hashing: Medium Array & Subarrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-40-rearrange-array-elements-by-sign",
      "prob-41-next-permutation",
      "prob-43-longest-consecutive-sequence",
      "prob-44-set-matrix-zeroes"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 21,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Medium Array & Subarrays & Hard Array Problems",
    "objectives": "Master Arrays & Hashing: Medium Array & Subarrays & Hard Array Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-45-rotate-image-matrix-by-90-degrees",
      "prob-46-spiral-matrix",
      "prob-47-count-subarray-sum-equals-k",
      "prob-49-majority-element-ii-n-3"
    ],
    "targetCount": 4,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 22,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Hard Array Problems",
    "objectives": "Master Arrays & Hashing: Hard Array Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-52-largest-subarray-with-0-sum",
      "prob-53-count-subarrays-with-given-xor-k",
      "prob-54-merge-overlapping-intervals",
      "prob-59-maximum-product-subarray"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 23,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Arrays & Hashing",
    "subtopic": "Hard Array Problems",
    "objectives": "Master Arrays & Hashing: Hard Array Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-55-merge-two-sorted-arrays-in-o-1-space",
      "prob-56-find-the-missing-and-repeating-number",
      "prob-57-count-inversions-in-an-array",
      "prob-58-reverse-pairs"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 24,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "objectives": "Master Sliding Window & Two Pointers: Two Pointers through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-443-valid-palindrome-ii-at-most-1-deletion",
      "prob-440-container-with-most-water",
      "prob-50-3sum",
      "prob-441-3sum-closest",
      "prob-51-4sum"
    ],
    "targetCount": 5,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 25,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers & Variable Window (Distinct & Counting)",
    "objectives": "Master Sliding Window & Two Pointers: Two Pointers & Variable Window (Distinct & Counting) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-442-4sum-ii",
      "prob-444-minimum-size-subarray-sum",
      "prob-162-longest-substring-without-repeating-characters",
      "prob-163-max-consecutive-ones-iii"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 26,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Variable Window (Distinct & Counting)",
    "objectives": "Master Sliding Window & Two Pointers: Variable Window (Distinct & Counting) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-164-fruit-into-baskets",
      "prob-448-maximum-erasure-value",
      "prob-165-longest-repeating-character-replacement",
      "prob-445-permutation-in-string"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 27,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Variable Window (Distinct & Counting)",
    "objectives": "Master Sliding Window & Two Pointers: Variable Window (Distinct & Counting) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-446-find-all-anagrams-in-a-string",
      "prob-169-maximum-points-you-can-obtain-from-cards",
      "prob-447-subarray-product-less-than-k",
      "prob-449-frequency-of-the-most-frequent-element"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 28,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Hard Sliding Window",
    "objectives": "Master Sliding Window & Two Pointers: Hard Sliding Window through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-166-binary-subarrays-with-sum",
      "prob-167-count-number-of-nice-subarrays",
      "prob-168-number-of-substrings-containing-all-three-characters",
      "prob-374-count-number-of-substrings-with-at-most-k-distinct-characters"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 29,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Hard Sliding Window",
    "objectives": "Master Sliding Window & Two Pointers: Hard Sliding Window through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-170-subarrays-with-k-different-integers",
      "prob-152-trapping-rain-water",
      "prob-171-minimum-window-substring",
      "prob-395-minimum-window-subsequence"
    ],
    "targetCount": 4,
    "estimatedMinutes": 145
  },
  {
    "dayNumber": 30,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on 1D Arrays",
    "objectives": "Master Binary Search: BS on 1D Arrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-60-binary-search-search-in-sorted-array",
      "prob-61-implement-lower-bound",
      "prob-62-implement-upper-bound",
      "prob-63-search-insert-position",
      "prob-371-floor-and-ceil-in-sorted-array"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 31,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on 1D Arrays",
    "objectives": "Master Binary Search: BS on 1D Arrays through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-64-first-and-last-position-of-element-in-sorted-array",
      "prob-65-count-occurrences-in-sorted-array",
      "prob-66-search-in-rotated-sorted-array",
      "prob-67-search-in-rotated-sorted-array-ii-with-duplicates",
      "prob-68-find-minimum-in-rotated-sorted-array"
    ],
    "targetCount": 5,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 32,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on 1D Arrays & BS on Answers",
    "objectives": "Master Binary Search: BS on 1D Arrays & BS on Answers through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-69-single-element-in-a-sorted-array",
      "prob-70-find-peak-element",
      "prob-71-square-root-of-an-integer",
      "prob-72-find-nth-root-of-integer-m"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 33,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on Answers",
    "objectives": "Master Binary Search: BS on Answers through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-73-koko-eating-bananas",
      "prob-74-minimum-days-to-make-m-bouquets",
      "prob-75-find-the-smallest-divisor-given-a-threshold",
      "prob-76-capacity-to-ship-packages-within-d-days"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 34,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on Answers",
    "objectives": "Master Binary Search: BS on Answers through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-82-k-th-element-of-two-sorted-arrays",
      "prob-77-aggressive-cows",
      "prob-78-book-allocation-problem",
      "prob-79-split-array-largest-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 145
  },
  {
    "dayNumber": 35,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on Answers & BS on 2D Matrices",
    "objectives": "Master Binary Search: BS on Answers & BS on 2D Matrices through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-80-painter-s-partition-problem",
      "prob-372-minimize-max-distance-to-gas-stations",
      "prob-81-median-of-two-sorted-arrays",
      "prob-83-search-a-2d-matrix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 145
  },
  {
    "dayNumber": 36,
    "phase": "Phase 1: Foundations, Math & Elementary Algorithms",
    "topic": "Binary Search",
    "subtopic": "BS on 2D Matrices",
    "objectives": "Master Binary Search: BS on 2D Matrices through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-84-search-a-2d-matrix-ii",
      "prob-85-find-a-peak-element-ii-2d-peak",
      "prob-86-matrix-median-row-wise-sorted-matrix",
      "prob-373-matrix-median-in-row-wise-sorted-matrix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 37,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Basic Strings",
    "objectives": "Master Strings: Basic Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-87-remove-outermost-parentheses",
      "prob-89-largest-odd-number-in-string",
      "prob-90-longest-common-prefix",
      "prob-91-isomorphic-strings"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 38,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Basic Strings & Medium Strings",
    "objectives": "Master Strings: Basic Strings & Medium Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-92-rotate-string-check-if-a-is-rotation-of-b",
      "prob-94-maximum-nesting-depth-of-the-parentheses",
      "prob-95-roman-to-integer",
      "prob-88-reverse-words-in-a-string"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 39,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Medium Strings",
    "objectives": "Master Strings: Medium Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-93-sort-characters-by-frequency",
      "prob-96-integer-to-roman",
      "prob-97-string-to-integer-atoi",
      "prob-100-minimum-add-to-make-parentheses-valid"
    ],
    "targetCount": 4,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 40,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Medium Strings & Advanced Strings & Pattern Matching",
    "objectives": "Master Strings: Medium Strings & Advanced Strings & Pattern Matching through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-98-longest-palindromic-substring",
      "prob-375-sum-of-beauty-of-all-substrings",
      "prob-99-count-number-of-substrings-with-k-distinct-chars",
      "prob-360-rabin-karp-string-matching-algorithm"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 41,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Advanced Strings & Pattern Matching",
    "objectives": "Master Strings: Advanced Strings & Pattern Matching through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-432-rabin-karp-algorithm-for-pattern-searching",
      "prob-361-kmp-algorithm-for-pattern-searching",
      "prob-362-z-algorithm-for-pattern-searching",
      "prob-431-longest-happy-prefix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 42,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Strings",
    "subtopic": "Advanced Strings & Pattern Matching",
    "objectives": "Master Strings: Advanced Strings & Pattern Matching through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-433-minimum-characters-to-add-at-front-for-palindrome",
      "prob-359-shortest-palindrome-kmp-prefix-table",
      "prob-430-shortest-palindrome-kmp-lps"
    ],
    "targetCount": 3,
    "estimatedMinutes": 120
  },
  {
    "dayNumber": 43,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Singly Linked List Basics",
    "objectives": "Master Linked List: Singly Linked List Basics through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-376-introduction-to-linked-list-traversal",
      "prob-377-insert-node-at-beginning-end-of-linked-list",
      "prob-101-middle-of-the-linked-list",
      "prob-102-reverse-linked-list",
      "prob-103-linked-list-cycle-detection"
    ],
    "targetCount": 5,
    "estimatedMinutes": 105
  },
  {
    "dayNumber": 44,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Doubly Linked List Basics & Medium Linked List",
    "objectives": "Master Linked List: Doubly Linked List Basics & Medium Linked List through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-105-find-length-of-loop-in-linked-list",
      "prob-106-palindrome-linked-list",
      "prob-111-sort-a-ll-of-0-s-1-s-and-2-s",
      "prob-112-intersection-point-of-two-linked-lists",
      "prob-104-linked-list-cycle-ii-find-start-of-cycle"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 45,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Medium Linked List",
    "objectives": "Master Linked List: Medium Linked List through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-108-remove-nth-node-from-end-of-list",
      "prob-109-delete-middle-node-of-linked-list",
      "prob-378-segregate-odd-and-even-nodes-in-linked-list",
      "prob-107-segregate-odd-and-even-nodes-in-ll"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 46,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Medium Linked List",
    "objectives": "Master Linked List: Medium Linked List through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-379-sort-a-linked-list-of-0s-1s-and-2s",
      "prob-380-add-1-to-a-number-represented-as-linked-list",
      "prob-113-add-two-numbers-represented-by-ll",
      "prob-110-sort-linked-list-merge-sort-on-ll"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 47,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Medium Linked List",
    "objectives": "Master Linked List: Medium Linked List through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-330-introduction-to-doubly-linked-list",
      "prob-331-insert-a-node-in-doubly-linked-list",
      "prob-332-delete-a-node-in-doubly-linked-list",
      "prob-333-reverse-a-doubly-linked-list"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 48,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Medium Linked List & Hard Linked List & DLL",
    "objectives": "Master Linked List: Medium Linked List & Hard Linked List & DLL through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-335-find-pairs-with-given-sum-in-sorted-dll",
      "prob-382-find-pairs-with-given-sum-in-doubly-linked-list",
      "prob-336-remove-duplicates-from-sorted-dll",
      "prob-383-remove-duplicates-from-sorted-doubly-linked-list"
    ],
    "targetCount": 4,
    "estimatedMinutes": 95
  },
  {
    "dayNumber": 49,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Hard Linked List & DLL",
    "objectives": "Master Linked List: Hard Linked List & DLL through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-334-delete-all-occurrences-of-a-key-in-dll",
      "prob-381-delete-all-occurrences-of-a-key-in-doubly-linked-list",
      "prob-115-rotate-list",
      "prob-116-flattening-of-a-linked-list"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 50,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Linked List",
    "subtopic": "Hard Linked List & DLL",
    "objectives": "Master Linked List: Hard Linked List & DLL through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-117-copy-list-with-random-pointer",
      "prob-118-lru-cache",
      "prob-114-reverse-nodes-in-k-group",
      "prob-119-lfu-cache"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 51,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Basics & Implementations",
    "objectives": "Master Stack & Queue: Basics & Implementations through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-389-implement-stack-using-array",
      "prob-390-implement-queue-using-array",
      "prob-391-implement-stack-using-linked-list",
      "prob-392-implement-queue-using-linked-list"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 52,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Basics & Implementations & Infix, Prefix & Postfix",
    "objectives": "Master Stack & Queue: Basics & Implementations & Infix, Prefix & Postfix through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-147-implement-queue-using-stacks",
      "prob-148-implement-stack-using-queues",
      "prob-145-valid-parentheses",
      "prob-146-min-stack"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 53,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Infix, Prefix & Postfix",
    "objectives": "Master Stack & Queue: Infix, Prefix & Postfix through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-337-infix-to-postfix-conversion-using-stack",
      "prob-393-infix-to-prefix-conversion",
      "prob-338-prefix-to-infix-conversion",
      "prob-339-prefix-to-postfix-conversion"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 54,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Infix, Prefix & Postfix & Monotonic Stack & Queue",
    "objectives": "Master Stack & Queue: Infix, Prefix & Postfix & Monotonic Stack & Queue through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-340-postfix-to-prefix-conversion",
      "prob-341-postfix-to-infix-conversion",
      "prob-149-next-greater-element-i",
      "prob-150-next-greater-element-ii-circular"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 55,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Monotonic Stack & Queue",
    "objectives": "Master Stack & Queue: Monotonic Stack & Queue through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-151-next-smaller-element",
      "prob-394-number-of-nges-to-the-right",
      "prob-153-asteroid-collision",
      "prob-156-remove-k-digits"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 56,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Monotonic Stack & Queue",
    "objectives": "Master Stack & Queue: Monotonic Stack & Queue through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-154-sum-of-subarray-minimums",
      "prob-155-sum-of-subarray-ranges",
      "prob-160-online-stock-span",
      "prob-161-the-celebrity-problem"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 57,
    "phase": "Phase 2: Linear Data Structures, Strings & Linked Lists",
    "topic": "Stack & Queue",
    "subtopic": "Monotonic Stack & Queue & Implementation Problems",
    "objectives": "Master Stack & Queue: Monotonic Stack & Queue & Implementation Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-157-largest-rectangle-in-histogram",
      "prob-158-maximal-rectangle-in-binary-matrix",
      "prob-159-sliding-window-maximum"
    ],
    "targetCount": 3,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 58,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Subsequences & Subsets",
    "objectives": "Master Recursion & Backtracking: Subsequences & Subsets through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-384-generate-all-binary-strings-without-consecutive-1s",
      "prob-120-generate-parentheses",
      "prob-121-subsets",
      "prob-385-count-subsequences-with-sum-k"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 59,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Subsequences & Subsets",
    "objectives": "Master Recursion & Backtracking: Subsequences & Subsets through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-122-subsets-ii-with-duplicates",
      "prob-470-letter-case-permutation",
      "prob-123-combination-sum",
      "prob-124-combination-sum-ii-no-duplicates-1-use"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 60,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Permutations & Combinations",
    "objectives": "Master Recursion & Backtracking: Permutations & Combinations through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-125-combination-sum-iii",
      "prob-126-letter-combinations-of-a-phone-number",
      "prob-471-restore-ip-addresses",
      "prob-127-palindrome-partitioning"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 61,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Permutations & Combinations & Hard Backtracking",
    "objectives": "Master Recursion & Backtracking: Permutations & Combinations & Hard Backtracking through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-128-word-search-in-2d-grid",
      "prob-132-rat-in-a-maze-problem",
      "prob-131-m-coloring-problem",
      "prob-473-matchsticks-to-square"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 62,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "objectives": "Master Recursion & Backtracking: Hard Backtracking through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-474-partition-to-k-equal-sum-subsets",
      "prob-129-n-queens",
      "prob-130-sudoku-solver"
    ],
    "targetCount": 3,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 63,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "objectives": "Master Recursion & Backtracking: Hard Backtracking through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-386-expression-add-operators",
      "prob-472-word-break-ii-all-sentences",
      "prob-133-word-break-ii-print-all-sentences"
    ],
    "targetCount": 3,
    "estimatedMinutes": 120
  },
  {
    "dayNumber": 64,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Tree Traversals & Structure",
    "objectives": "Master Binary Trees & BST: Tree Traversals & Structure through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-197-maximum-depth-of-binary-tree",
      "prob-196-invert-binary-tree",
      "prob-200-same-tree",
      "prob-202-binary-tree-level-order-traversal",
      "prob-199-balanced-binary-tree"
    ],
    "targetCount": 5,
    "estimatedMinutes": 125
  },
  {
    "dayNumber": 65,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Tree Traversals & Structure",
    "objectives": "Master Binary Trees & BST: Tree Traversals & Structure through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-198-diameter-of-binary-tree",
      "prob-201-symmetric-tree",
      "prob-401-iterative-preorder-traversal",
      "prob-402-iterative-inorder-traversal"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 66,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Tree Traversals & Structure & Medium Tree Problems",
    "objectives": "Master Binary Trees & BST: Tree Traversals & Structure & Medium Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-404-preorder-inorder-and-postorder-in-one-traversal",
      "prob-203-binary-tree-zigzag-level-order-traversal",
      "prob-204-boundary-traversal-of-binary-tree",
      "prob-403-iterative-postorder-traversal-using-1-stack"
    ],
    "targetCount": 4,
    "estimatedMinutes": 85
  },
  {
    "dayNumber": 67,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Medium Tree Problems",
    "objectives": "Master Binary Trees & BST: Medium Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-208-binary-tree-right-side-view",
      "prob-206-top-view-of-binary-tree",
      "prob-207-bottom-view-of-binary-tree",
      "prob-205-vertical-order-traversal-of-a-binary-tree"
    ],
    "targetCount": 4,
    "estimatedMinutes": 70
  },
  {
    "dayNumber": 68,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Medium Tree Problems",
    "objectives": "Master Binary Trees & BST: Medium Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-405-root-to-node-path-in-binary-tree",
      "prob-209-lowest-common-ancestor-of-a-binary-tree",
      "prob-344-maximum-width-of-binary-tree",
      "prob-406-check-for-children-sum-property-in-binary-tree"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 69,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Medium Tree Problems",
    "objectives": "Master Binary Trees & BST: Medium Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-345-children-sum-property-in-binary-tree",
      "prob-210-binary-tree-maximum-path-sum",
      "prob-346-all-nodes-distance-k-in-binary-tree",
      "prob-347-minimum-time-taken-to-burn-binary-tree-from-a-node"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 70,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Hard Tree Problems",
    "objectives": "Master Binary Trees & BST: Hard Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-348-count-total-nodes-in-a-complete-binary-tree",
      "prob-211-construct-tree-from-preorder-and-inorder",
      "prob-212-construct-tree-from-postorder-and-inorder",
      "prob-407-construct-binary-tree-from-inorder-and-postorder"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 71,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Hard Tree Problems",
    "objectives": "Master Binary Trees & BST: Hard Tree Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-213-serialize-and-deserialize-binary-tree",
      "prob-342-morris-inorder-traversal-of-binary-tree",
      "prob-343-morris-preorder-traversal-of-binary-tree",
      "prob-214-flatten-binary-tree-to-linked-list"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 72,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Binary Search Tree (BST) Basics",
    "objectives": "Master Binary Trees & BST: Binary Search Tree (BST) Basics through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-408-introduction-to-binary-search-trees",
      "prob-215-search-in-a-binary-search-tree",
      "prob-409-find-min-max-in-bst",
      "prob-216-ceil-floor-in-a-bst"
    ],
    "targetCount": 4,
    "estimatedMinutes": 70
  },
  {
    "dayNumber": 73,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Binary Search Tree (BST) Basics & Medium & Hard BST",
    "objectives": "Master Binary Trees & BST: Binary Search Tree (BST) Basics & Medium & Hard BST through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-217-insert-a-given-node-in-bst",
      "prob-218-delete-a-node-in-bst",
      "prob-220-validate-binary-search-tree",
      "prob-219-kth-smallest-element-in-a-bst"
    ],
    "targetCount": 4,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 74,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Medium & Hard BST",
    "objectives": "Master Binary Trees & BST: Medium & Hard BST through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-221-lowest-common-ancestor-of-a-bst",
      "prob-222-construct-bst-from-preorder-traversal",
      "prob-349-inorder-successor-and-predecessor-in-bst",
      "prob-410-inorder-predecessor-and-successor-in-bst"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 75,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Binary Trees & BST",
    "subtopic": "Medium & Hard BST",
    "objectives": "Master Binary Trees & BST: Medium & Hard BST through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-223-binary-search-tree-iterator",
      "prob-224-two-sum-iv-input-is-a-bst",
      "prob-225-recover-binary-search-tree",
      "prob-350-largest-bst-in-binary-tree"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 76,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap Fundamentals & Implementation & Medium Heap Problems",
    "objectives": "Master Heap / Priority Queue: Heap Fundamentals & Implementation & Medium Heap Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-396-check-if-an-array-represents-a-min-heap",
      "prob-397-convert-min-heap-to-max-heap",
      "prob-458-last-stone-weight",
      "prob-399-replace-each-array-element-by-its-corresponding-rank",
      "prob-457-kth-largest-element-in-a-stream"
    ],
    "targetCount": 5,
    "estimatedMinutes": 95
  },
  {
    "dayNumber": 77,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Heap / Priority Queue",
    "subtopic": "Medium Heap Problems",
    "objectives": "Master Heap / Priority Queue: Medium Heap Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-172-kth-largest-element-in-an-array",
      "prob-173-kth-smallest-element-in-an-array",
      "prob-398-sort-a-k-sorted-array-nearly-sorted-array",
      "prob-174-sort-k-sorted-nearly-sorted-array"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 78,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Heap / Priority Queue",
    "subtopic": "Medium Heap Problems",
    "objectives": "Master Heap / Priority Queue: Medium Heap Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-175-k-closest-points-to-origin",
      "prob-176-top-k-frequent-elements",
      "prob-460-find-k-pairs-with-smallest-sums",
      "prob-459-reorganize-string"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 79,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Heap / Priority Queue",
    "subtopic": "Hard Heap Problems",
    "objectives": "Master Heap / Priority Queue: Hard Heap Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-177-task-scheduler",
      "prob-178-hands-of-straights",
      "prob-462-seat-reservation-manager",
      "prob-179-design-twitter"
    ],
    "targetCount": 4,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 80,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Heap / Priority Queue",
    "subtopic": "Hard Heap Problems",
    "objectives": "Master Heap / Priority Queue: Hard Heap Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-180-merge-k-sorted-lists",
      "prob-181-find-median-from-data-stream",
      "prob-461-ipo-maximize-capital",
      "prob-463-minimum-number-of-refueling-stops"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 81,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Greedy & Intervals",
    "subtopic": "Easy Greedy & Medium Greedy",
    "objectives": "Master Greedy & Intervals: Easy Greedy & Medium Greedy through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-182-assign-cookies",
      "prob-185-lemonade-change",
      "prob-184-find-minimum-number-of-coins",
      "prob-400-find-minimum-number-of-coins-greedy",
      "prob-187-n-meetings-in-one-room"
    ],
    "targetCount": 5,
    "estimatedMinutes": 75
  },
  {
    "dayNumber": 82,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Greedy & Intervals",
    "subtopic": "Medium Greedy",
    "objectives": "Master Greedy & Intervals: Medium Greedy through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-183-fractional-knapsack-problem",
      "prob-188-minimum-platforms-required-for-railway",
      "prob-189-job-sequencing-problem-with-deadlines",
      "prob-191-jump-game"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 83,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Greedy & Intervals",
    "subtopic": "Medium Greedy",
    "objectives": "Master Greedy & Intervals: Medium Greedy through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-192-jump-game-ii-minimum-jumps",
      "prob-193-gas-station-circular-tour",
      "prob-186-valid-parenthesis-string-with-wildcard",
      "prob-195-insert-interval"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 84,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Greedy & Intervals",
    "subtopic": "Intervals",
    "objectives": "Master Greedy & Intervals: Intervals through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-194-non-overlapping-intervals",
      "prob-464-minimum-number-of-arrows-to-burst-balloons",
      "prob-467-maximum-length-of-pair-chain",
      "prob-465-video-stitching"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 85,
    "phase": "Phase 3: Hierarchical Structures, Recursion, Trees & Greedy",
    "topic": "Greedy & Intervals",
    "subtopic": "Intervals",
    "objectives": "Master Greedy & Intervals: Intervals through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-466-minimum-deletions-to-make-character-frequencies-unique",
      "prob-468-queue-reconstruction-by-height",
      "prob-190-candy-distribute-minimum-candies",
      "prob-469-patching-array"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 86,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Graph Basics & Traversals & Grid Problems (BFS/DFS)",
    "objectives": "Master Graphs: Graph Basics & Traversals & Grid Problems (BFS/DFS) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-411-introduction-to-graph-representation-adjacency-matrix-list",
      "prob-226-number-of-provinces",
      "prob-228-flood-fill",
      "prob-227-number-of-islands"
    ],
    "targetCount": 4,
    "estimatedMinutes": 95
  },
  {
    "dayNumber": 87,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Grid Problems (BFS/DFS)",
    "objectives": "Master Graphs: Grid Problems (BFS/DFS) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-229-rotting-oranges",
      "prob-230-0-1-matrix-distance-to-nearest-0",
      "prob-231-surrounded-regions-capture-o-s",
      "prob-232-number-of-enclaves"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 88,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Grid Problems (BFS/DFS) & Cycles & Bipartite",
    "objectives": "Master Graphs: Grid Problems (BFS/DFS) & Cycles & Bipartite through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-234-is-graph-bipartite",
      "prob-235-course-schedule-cycle-detection-in-directed-graph",
      "prob-236-course-schedule-ii-task-order",
      "prob-237-find-eventual-safe-states"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 89,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Topological Sort",
    "objectives": "Master Graphs: Topological Sort through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-239-shortest-path-in-directed-acyclic-graph-dag",
      "prob-238-alien-dictionary",
      "prob-233-word-ladder",
      "prob-240-dijkstra-s-algorithm-shortest-path"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 90,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Shortest Paths",
    "objectives": "Master Graphs: Shortest Paths through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-241-shortest-path-in-binary-matrix",
      "prob-242-path-with-minimum-effort",
      "prob-243-cheapest-flights-within-k-stops",
      "prob-244-network-delay-time"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 91,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Shortest Paths",
    "objectives": "Master Graphs: Shortest Paths through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-351-minimum-multiplications-to-reach-end",
      "prob-412-minimum-steps-to-reach-end-by-multiplication",
      "prob-352-number-of-ways-to-arrive-at-destination",
      "prob-353-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 92,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Shortest Paths & Minimum Spanning Tree & Disjoint Set",
    "objectives": "Master Graphs: Shortest Paths & Minimum Spanning Tree & Disjoint Set through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-245-minimum-spanning-tree-prim-s-algorithm",
      "prob-246-kruskal-s-algorithm-mst-using-dsu",
      "prob-247-redundant-connection",
      "prob-248-number-of-operations-to-make-network-connected"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 93,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Minimum Spanning Tree & Disjoint Set",
    "objectives": "Master Graphs: Minimum Spanning Tree & Disjoint Set through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-249-most-stones-removed-with-same-row-or-column",
      "prob-250-accounts-merge",
      "prob-251-making-a-large-island",
      "prob-354-swim-in-rising-water"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 94,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Graphs",
    "subtopic": "Other Graph Algorithms",
    "objectives": "Master Graphs: Other Graph Algorithms through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-253-strongly-connected-components-kosaraju-s-algorithm",
      "prob-252-bridges-in-graph-tarjan-s-algorithm",
      "prob-355-articulation-point-in-graph"
    ],
    "targetCount": 3,
    "estimatedMinutes": 120
  },
  {
    "dayNumber": 95,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "Introduction & 1D DP",
    "objectives": "Master Dynamic Programming: Introduction & 1D DP through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-254-climbing-stairs",
      "prob-255-frog-jump-geek-jump",
      "prob-356-frog-jump-with-k-distance",
      "prob-413-frog-jump-with-k-distances"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 96,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "Introduction & 1D DP",
    "objectives": "Master Dynamic Programming: Introduction & 1D DP through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-256-house-robber",
      "prob-257-house-robber-ii-circular",
      "prob-258-ninja-s-training-2d-activity-dp",
      "prob-414-ninja-s-training"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 97,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "2D/3D Grid DP",
    "objectives": "Master Dynamic Programming: 2D/3D Grid DP through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-259-unique-paths-in-grid",
      "prob-260-unique-paths-ii-with-obstacles",
      "prob-261-minimum-path-sum-in-grid",
      "prob-262-triangle-minimum-path-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 98,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "2D/3D Grid DP & DP on Subsequences / Knapsack",
    "objectives": "Master Dynamic Programming: 2D/3D Grid DP & DP on Subsequences / Knapsack through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-263-minimum-falling-path-sum",
      "prob-264-cherry-pickup-ii-3d-dp",
      "prob-265-subset-sum-problem",
      "prob-266-partition-equal-subset-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 99,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Subsequences / Knapsack",
    "objectives": "Master Dynamic Programming: DP on Subsequences / Knapsack through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-268-count-subsets-with-sum-k",
      "prob-357-count-subsets-with-given-difference",
      "prob-416-count-partitions-with-given-difference",
      "prob-269-0-1-knapsack-problem"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 100,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Subsequences / Knapsack",
    "objectives": "Master Dynamic Programming: DP on Subsequences / Knapsack through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-270-target-sum",
      "prob-271-coin-change-minimum-coins",
      "prob-272-coin-change-ii-number-of-ways",
      "prob-417-unbounded-knapsack"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 101,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Subsequences / Knapsack",
    "objectives": "Master Dynamic Programming: DP on Subsequences / Knapsack through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-418-rod-cutting-problem",
      "prob-273-unbounded-knapsack-rod-cutting",
      "prob-267-partition-array-into-two-arrays-to-minimize-sum-difference",
      "prob-415-partition-set-into-2-subsets-with-min-absolute-sum-difference"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 102,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Subsequences / Knapsack & DP on Strings",
    "objectives": "Master Dynamic Programming: DP on Subsequences / Knapsack & DP on Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-274-longest-common-subsequence-lcs",
      "prob-275-print-longest-common-subsequence",
      "prob-419-longest-common-substring",
      "prob-276-longest-palindromic-subsequence"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 103,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Strings",
    "objectives": "Master Dynamic Programming: DP on Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-277-minimum-insertions-to-make-string-palindrome",
      "prob-420-minimum-insertions-deletions-to-convert-string-a-to-b",
      "prob-278-shortest-common-supersequence",
      "prob-279-distinct-subsequences"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 104,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Strings",
    "objectives": "Master Dynamic Programming: DP on Strings through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-280-edit-distance",
      "prob-281-wildcard-matching",
      "prob-282-best-time-to-buy-and-sell-stock-ii-infinite-transactions",
      "prob-421-best-time-to-buy-and-sell-stock-with-transaction-fee"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 105,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on Strings & DP on Stocks",
    "objectives": "Master Dynamic Programming: DP on Strings & DP on Stocks through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-285-best-time-to-buy-and-sell-stock-with-cooldown",
      "prob-283-best-time-to-buy-and-sell-stock-iii-at-most-2-transactions",
      "prob-284-best-time-to-buy-and-sell-stock-iv-at-most-k-transactions",
      "prob-286-longest-increasing-subsequence-lis"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 106,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on LIS (Longest Increasing Subsequence)",
    "objectives": "Master Dynamic Programming: DP on LIS (Longest Increasing Subsequence) through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-287-print-longest-increasing-subsequence",
      "prob-288-largest-divisible-subset",
      "prob-289-longest-string-chain",
      "prob-290-longest-bitonic-subsequence"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 107,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "DP on LIS (Longest Increasing Subsequence) & Partition DP / MCM",
    "objectives": "Master Dynamic Programming: DP on LIS (Longest Increasing Subsequence) & Partition DP / MCM through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-291-number-of-longest-increasing-subsequences",
      "prob-358-maximum-profit-in-job-scheduling",
      "prob-292-matrix-chain-multiplication-mcm",
      "prob-293-cost-to-cut-a-stick"
    ],
    "targetCount": 4,
    "estimatedMinutes": 115
  },
  {
    "dayNumber": 108,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "Partition DP / MCM",
    "objectives": "Master Dynamic Programming: Partition DP / MCM through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-422-minimum-cost-to-cut-a-stick",
      "prob-294-burst-balloons",
      "prob-295-evaluate-boolean-expression-to-true",
      "prob-297-partition-array-for-maximum-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 109,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Dynamic Programming",
    "subtopic": "Partition DP / MCM & DP on Squares & Advanced",
    "objectives": "Master Dynamic Programming: Partition DP / MCM & DP on Squares & Advanced through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-296-palindrome-partitioning-ii-min-cuts",
      "prob-423-palindrome-partitioning-ii-minimum-cuts",
      "prob-425-count-square-submatrices-with-all-ones",
      "prob-424-maximum-rectangle-area-with-all-1s-in-binary-matrix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 145
  },
  {
    "dayNumber": 110,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation Basics",
    "objectives": "Master Bit Manipulation: Bit Manipulation Basics through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-387-introduction-to-bit-manipulation-get-set-clear-bit",
      "prob-134-check-if-the-i-th-bit-is-set-or-not",
      "prob-135-check-if-a-number-is-odd-or-not",
      "prob-136-check-if-a-number-is-power-of-2"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 111,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation Basics",
    "objectives": "Master Bit Manipulation: Bit Manipulation Basics through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-137-count-number-of-set-bits-number-of-1-bits",
      "prob-138-counting-bits-0-to-n",
      "prob-140-minimum-bit-flips-to-convert-number",
      "prob-451-counting-bits"
    ],
    "targetCount": 4,
    "estimatedMinutes": 60
  },
  {
    "dayNumber": 112,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Bit Manipulation",
    "subtopic": "XOR & Number Problems",
    "objectives": "Master Bit Manipulation: XOR & Number Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-143-find-xor-of-numbers-from-l-to-r",
      "prob-450-reverse-bits",
      "prob-139-divide-two-integers-without-or",
      "prob-141-single-number-ii-every-element-appears-3-times"
    ],
    "targetCount": 4,
    "estimatedMinutes": 80
  },
  {
    "dayNumber": 113,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Bit Manipulation",
    "subtopic": "XOR & Number Problems & Advanced Bit Manipulation",
    "objectives": "Master Bit Manipulation: XOR & Number Problems & Advanced Bit Manipulation through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-142-single-number-iii-two-numbers-appearing-once",
      "prob-388-two-numbers-with-odd-occurrences",
      "prob-452-sum-of-two-integers-without-plus-minus",
      "prob-144-power-set-using-bit-manipulation"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 114,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Bit Manipulation",
    "subtopic": "Advanced Bit Manipulation",
    "objectives": "Master Bit Manipulation: Advanced Bit Manipulation through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-453-bitwise-and-of-numbers-range",
      "prob-454-total-hamming-distance",
      "prob-455-maximum-product-of-word-lengths",
      "prob-456-gray-code"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 115,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Tries",
    "subtopic": "Trie Construction & Search",
    "objectives": "Master Tries: Trie Construction & Search through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-298-implement-trie-prefix-tree",
      "prob-299-implement-trie-ii-prefix-with-counts",
      "prob-426-implement-trie-ii-prefix-tree-with-count",
      "prob-300-complete-string-longest-string-with-all-prefixes",
      "prob-427-longest-word-with-all-prefixes-complete-string"
    ],
    "targetCount": 5,
    "estimatedMinutes": 125
  },
  {
    "dayNumber": 116,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Tries",
    "subtopic": "Trie Construction & Search & Advanced Trie Problems",
    "objectives": "Master Tries: Trie Construction & Search & Advanced Trie Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-302-design-add-and-search-words",
      "prob-475-design-add-and-search-words-data-structure",
      "prob-476-replace-words-prefix-root-replacement",
      "prob-301-count-distinct-substrings"
    ],
    "targetCount": 4,
    "estimatedMinutes": 100
  },
  {
    "dayNumber": 117,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Tries",
    "subtopic": "Advanced Trie Problems",
    "objectives": "Master Tries: Advanced Trie Problems through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-428-number-of-distinct-substrings-in-a-string",
      "prob-304-maximum-xor-of-two-numbers-in-array",
      "prob-305-maximum-xor-with-an-element-from-array",
      "prob-429-maximum-xor-with-an-element-from-array-offline-queries"
    ],
    "targetCount": 4,
    "estimatedMinutes": 160
  },
  {
    "dayNumber": 118,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Tries",
    "subtopic": "Bitwise Trie",
    "objectives": "Master Tries: Bitwise Trie through focused problem solving, runtime complexity analysis, and pattern identification.",
    "suggestedProblemIds": [
      "prob-303-word-search-ii-boggle-with-trie",
      "prob-477-concatenated-words",
      "prob-478-stream-of-characters",
      "prob-479-prefix-and-suffix-search"
    ],
    "targetCount": 4,
    "estimatedMinutes": 130
  },
  {
    "dayNumber": 119,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Consolidation & Mock Interview",
    "subtopic": "Timed 3-Problem Mixed SDE Assessment",
    "objectives": "Evaluate full-spectrum DSA problem-solving under timed interview conditions with multi-topic synthesis.",
    "suggestedProblemIds": [
      "prob-198-diameter-of-binary-tree",
      "prob-227-number-of-islands",
      "prob-274-longest-common-subsequence-lcs"
    ],
    "targetCount": 3,
    "estimatedMinutes": 90
  },
  {
    "dayNumber": 120,
    "phase": "Phase 4: Advanced Algorithms, Graphs, DP, Tries & Capstone",
    "topic": "Final Capstone & Readiness Audit",
    "subtopic": "120-Day DSA Mastery Certification & Retention Audit",
    "objectives": "Review retention stability across all 16 topics, perform spaced repetition audit, and achieve SDE interview readiness certification.",
    "suggestedProblemIds": [
      "prob-209-lowest-common-ancestor-of-a-binary-tree",
      "prob-240-dijkstra-s-algorithm-shortest-path",
      "prob-280-edit-distance"
    ],
    "targetCount": 3,
    "estimatedMinutes": 90
  }
];

  const CURRICULUM_TAXONOMY_AUDIT = [
  {
    "code": "A",
    "area": "Arrays & Hashing",
    "patterns": [
      {
        "name": "Frequency counting & Hash Maps",
        "tier": "Core",
        "keywords": [
          "frequency",
          "hash",
          "map",
          "count"
        ],
        "catalogCount": 128,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-1-count-digits",
          "prob-14-count-frequency-of-array-elements",
          "prob-15-find-highest-and-lowest-frequency-elements"
        ]
      },
      {
        "name": "Prefix / Suffix arrays & Range Sum",
        "tier": "Core",
        "keywords": [
          "prefix sum",
          "range sum",
          "product except self"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-33-longest-subarray-with-sum-k-positives-negatives",
          "prob-47-count-subarray-sum-equals-k",
          "prob-52-largest-subarray-with-0-sum"
        ]
      },
      {
        "name": "Difference arrays",
        "tier": "Important",
        "keywords": [
          "difference array",
          "corporate flight"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Subarray sums (Equals K, Longest)",
        "tier": "Core",
        "keywords": [
          "subarray sum",
          "longest subarray"
        ],
        "catalogCount": 8,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-32-longest-subarray-with-sum-k-positives",
          "prob-33-longest-subarray-with-sum-k-positives-negatives",
          "prob-38-print-maximum-subarray-sum-subarray"
        ]
      },
      {
        "name": "Kadane & Subarray Maximum variants",
        "tier": "Core",
        "keywords": [
          "kadane",
          "maximum subarray"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-37-maximum-subarray-kadane-s-algorithm",
          "prob-38-print-maximum-subarray-sum-subarray",
          "prob-79-split-array-largest-sum"
        ]
      },
      {
        "name": "In-place transformations & Inversions",
        "tier": "Important",
        "keywords": [
          "in-place",
          "rotate",
          "next permutation"
        ],
        "catalogCount": 17,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-23-check-if-array-is-sorted-and-rotated",
          "prob-24-remove-duplicates-from-sorted-array",
          "prob-25-rotate-array-by-k-elements-left-right"
        ]
      },
      {
        "name": "Dutch National Flag (0s, 1s, 2s)",
        "tier": "Core",
        "keywords": [
          "sort 0s 1s 2s",
          "dutch national flag"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-35-sort-colors-0s-1s-2s"
        ]
      },
      {
        "name": "Cyclic sort / Missing number",
        "tier": "Important",
        "keywords": [
          "missing number",
          "find duplicate",
          "first missing positive"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-29-find-missing-number"
        ]
      },
      {
        "name": "Boyer-Moore Majority Vote",
        "tier": "Core",
        "keywords": [
          "majority element"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-36-majority-element-n-2",
          "prob-49-majority-element-ii-n-3"
        ]
      },
      {
        "name": "Quickselect (Kth largest/smallest)",
        "tier": "Important",
        "keywords": [
          "quickselect",
          "kth largest"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-172-kth-largest-element-in-an-array",
          "prob-437-wiggle-sort-ii",
          "prob-457-kth-largest-element-in-a-stream"
        ]
      },
      {
        "name": "3Sum / 4Sum opposite-ends pointers",
        "tier": "Core",
        "keywords": [
          "3sum",
          "4sum",
          "three sum"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-50-3sum",
          "prob-51-4sum",
          "prob-441-3sum-closest"
        ]
      },
      {
        "name": "Longest Consecutive Sequence",
        "tier": "Core",
        "keywords": [
          "longest consecutive sequence"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-43-longest-consecutive-sequence"
        ]
      }
    ]
  },
  {
    "code": "B",
    "area": "Strings",
    "patterns": [
      {
        "name": "Character frequency & Anagrams",
        "tier": "Core",
        "keywords": [
          "anagram",
          "frequency",
          "isomorphic"
        ],
        "catalogCount": 17,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-14-count-frequency-of-array-elements",
          "prob-15-find-highest-and-lowest-frequency-elements",
          "prob-53-count-subarrays-with-given-xor-k"
        ]
      },
      {
        "name": "Palindromes & Two Pointers",
        "tier": "Core",
        "keywords": [
          "palindrome",
          "valid palindrome"
        ],
        "catalogCount": 11,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-3-check-palindrome-number",
          "prob-12-check-if-a-string-is-palindrome",
          "prob-106-palindrome-linked-list"
        ]
      },
      {
        "name": "Sliding window substring patterns",
        "tier": "Core",
        "keywords": [
          "longest substring",
          "character replacement"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-162-longest-substring-without-repeating-characters",
          "prob-165-longest-repeating-character-replacement"
        ]
      },
      {
        "name": "Minimum window substring",
        "tier": "Important",
        "keywords": [
          "minimum window substring"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-171-minimum-window-substring"
        ]
      },
      {
        "name": "KMP Algorithm (Prefix function)",
        "tier": "Important",
        "keywords": [
          "kmp",
          "lps",
          "longest prefix suffix"
        ],
        "catalogCount": 7,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-276-longest-palindromic-subsequence",
          "prob-277-minimum-insertions-to-make-string-palindrome",
          "prob-359-shortest-palindrome-kmp-prefix-table"
        ]
      },
      {
        "name": "Z-Algorithm / Rabin-Karp Rolling Hash",
        "tier": "Advanced",
        "keywords": [
          "rabin-karp",
          "rolling hash",
          "z-algorithm"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-360-rabin-karp-string-matching-algorithm",
          "prob-362-z-algorithm-for-pattern-searching",
          "prob-432-rabin-karp-algorithm-for-pattern-searching"
        ]
      },
      {
        "name": "Manacher Algorithm (Longest Palindromic Substring)",
        "tier": "Optional",
        "keywords": [
          "manacher"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "String DP (Edit Distance, LCS)",
        "tier": "Core",
        "keywords": [
          "edit distance",
          "longest common subsequence"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-274-longest-common-subsequence-lcs",
          "prob-275-print-longest-common-subsequence",
          "prob-276-longest-palindromic-subsequence"
        ]
      },
      {
        "name": "Trie string search & prefixes",
        "tier": "Core",
        "keywords": [
          "trie",
          "prefix"
        ],
        "catalogCount": 35,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-33-longest-subarray-with-sum-k-positives-negatives",
          "prob-47-count-subarray-sum-equals-k",
          "prob-52-largest-subarray-with-0-sum"
        ]
      }
    ]
  },
  {
    "code": "C",
    "area": "Sorting & Searching",
    "patterns": [
      {
        "name": "Merge Sort & Quick Sort",
        "tier": "Core",
        "keywords": [
          "merge sort",
          "quick sort"
        ],
        "catalogCount": 5,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-19-merge-sort",
          "prob-20-quick-sort",
          "prob-57-count-inversions-in-an-array"
        ]
      },
      {
        "name": "Counting / Radix Sort awareness",
        "tier": "Important",
        "keywords": [
          "counting sort",
          "radix"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-434-counting-sort",
          "prob-435-radix-sort"
        ]
      },
      {
        "name": "Custom Comparator patterns",
        "tier": "Core",
        "keywords": [
          "comparator",
          "custom sort",
          "largest number"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Binary search lower / upper bounds",
        "tier": "Core",
        "keywords": [
          "lower bound",
          "upper bound",
          "binary search"
        ],
        "catalogCount": 39,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-60-binary-search-search-in-sorted-array",
          "prob-61-implement-lower-bound",
          "prob-62-implement-upper-bound"
        ]
      },
      {
        "name": "Rotated sorted arrays & Peak finding",
        "tier": "Core",
        "keywords": [
          "rotated sorted",
          "peak element"
        ],
        "catalogCount": 5,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-66-search-in-rotated-sorted-array",
          "prob-67-search-in-rotated-sorted-array-ii-with-duplicates",
          "prob-68-find-minimum-in-rotated-sorted-array"
        ]
      },
      {
        "name": "2D Matrix binary search",
        "tier": "Important",
        "keywords": [
          "search a 2d matrix"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-83-search-a-2d-matrix",
          "prob-84-search-a-2d-matrix-ii"
        ]
      },
      {
        "name": "Binary search on answers / capacity",
        "tier": "Core",
        "keywords": [
          "koko",
          "capacity to ship",
          "aggressive cows",
          "book allocation"
        ],
        "catalogCount": 6,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-73-koko-eating-bananas",
          "prob-76-capacity-to-ship-packages-within-d-days",
          "prob-77-aggressive-cows"
        ]
      },
      {
        "name": "Parametric / median search",
        "tier": "Important",
        "keywords": [
          "median of two sorted arrays"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-81-median-of-two-sorted-arrays"
        ]
      }
    ]
  },
  {
    "code": "D",
    "area": "Linked Lists",
    "patterns": [
      {
        "name": "Reversal & Fast/Slow Pointers",
        "tier": "Core",
        "keywords": [
          "reverse linked list",
          "middle of linked list"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-102-reverse-linked-list"
        ]
      },
      {
        "name": "Cycle detection & Starting node",
        "tier": "Core",
        "keywords": [
          "detect loop",
          "cycle in linked list"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Merging two / K sorted lists",
        "tier": "Core",
        "keywords": [
          "merge two sorted lists",
          "merge k sorted lists"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-180-merge-k-sorted-lists"
        ]
      },
      {
        "name": "Reverse in K-group",
        "tier": "Important",
        "keywords": [
          "reverse nodes in k-group"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-114-reverse-nodes-in-k-group"
        ]
      },
      {
        "name": "Copy list with random pointer",
        "tier": "Important",
        "keywords": [
          "clone linked list with random pointer"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Flattening multi-level lists",
        "tier": "Important",
        "keywords": [
          "flattening a linked list"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Intersection of two linked lists",
        "tier": "Core",
        "keywords": [
          "intersection point of two linked lists"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-112-intersection-point-of-two-linked-lists"
        ]
      }
    ]
  },
  {
    "code": "E",
    "area": "Stacks & Queues",
    "patterns": [
      {
        "name": "Monotonic stack (NGE / NSE)",
        "tier": "Core",
        "keywords": [
          "next greater element",
          "next smaller element"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-149-next-greater-element-i",
          "prob-150-next-greater-element-ii-circular",
          "prob-151-next-smaller-element"
        ]
      },
      {
        "name": "Monotonic deque & Sliding window max",
        "tier": "Core",
        "keywords": [
          "sliding window maximum"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-159-sliding-window-maximum"
        ]
      },
      {
        "name": "Largest Rectangle in Histogram",
        "tier": "Important",
        "keywords": [
          "largest rectangle in histogram"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-157-largest-rectangle-in-histogram",
          "prob-158-maximal-rectangle-in-binary-matrix",
          "prob-424-maximum-rectangle-area-with-all-1s-in-binary-matrix"
        ]
      },
      {
        "name": "Trapping Rainwater (Stack & Pointers)",
        "tier": "Core",
        "keywords": [
          "trapping rainwater"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Expression evaluation & Parentheses",
        "tier": "Core",
        "keywords": [
          "valid parentheses",
          "evaluate reverse polish"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-145-valid-parentheses"
        ]
      }
    ]
  },
  {
    "code": "F",
    "area": "Binary Trees & BST",
    "patterns": [
      {
        "name": "DFS & BFS Traversals (Recursive/Iterative)",
        "tier": "Core",
        "keywords": [
          "inorder",
          "preorder",
          "level order"
        ],
        "catalogCount": 21,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-197-maximum-depth-of-binary-tree",
          "prob-202-binary-tree-level-order-traversal",
          "prob-203-binary-tree-zigzag-level-order-traversal"
        ]
      },
      {
        "name": "Views & Boundary traversal",
        "tier": "Core",
        "keywords": [
          "boundary traversal",
          "vertical order"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-46-spiral-matrix",
          "prob-204-boundary-traversal-of-binary-tree",
          "prob-205-vertical-order-traversal-of-a-binary-tree"
        ]
      },
      {
        "name": "Height, Diameter & Balanced checks",
        "tier": "Core",
        "keywords": [
          "diameter of binary tree",
          "maximum depth"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-197-maximum-depth-of-binary-tree",
          "prob-198-diameter-of-binary-tree"
        ]
      },
      {
        "name": "LCA in Binary Trees & BST",
        "tier": "Core",
        "keywords": [
          "lowest common ancestor"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-209-lowest-common-ancestor-of-a-binary-tree",
          "prob-221-lowest-common-ancestor-of-a-bst"
        ]
      },
      {
        "name": "Tree Construction from Traversals",
        "tier": "Core",
        "keywords": [
          "construct binary tree"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-407-construct-binary-tree-from-inorder-and-postorder"
        ]
      },
      {
        "name": "BST Search, Insert, Delete, Validate",
        "tier": "Core",
        "keywords": [
          "validate binary search tree",
          "search in a binary search tree"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-215-search-in-a-binary-search-tree",
          "prob-220-validate-binary-search-tree"
        ]
      },
      {
        "name": "Tree DP & Subtree Aggregation",
        "tier": "Important",
        "keywords": [
          "binary tree maximum path sum"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-210-binary-tree-maximum-path-sum"
        ]
      },
      {
        "name": "Serialization / Deserialization",
        "tier": "Important",
        "keywords": [
          "serialize and deserialize"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-213-serialize-and-deserialize-binary-tree"
        ]
      },
      {
        "name": "Morris Traversal (O(1) auxiliary space)",
        "tier": "Optional",
        "keywords": [
          "morris traversal"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-214-flatten-binary-tree-to-linked-list"
        ]
      }
    ]
  },
  {
    "code": "G",
    "area": "Heaps & Priority Queues",
    "patterns": [
      {
        "name": "Heap construction & Top-K elements",
        "tier": "Core",
        "keywords": [
          "kth largest",
          "top k frequent"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-172-kth-largest-element-in-an-array",
          "prob-176-top-k-frequent-elements",
          "prob-457-kth-largest-element-in-a-stream"
        ]
      },
      {
        "name": "K-way merge patterns",
        "tier": "Core",
        "keywords": [
          "merge k sorted"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-179-design-twitter",
          "prob-180-merge-k-sorted-lists"
        ]
      },
      {
        "name": "Two Heaps (Running Median)",
        "tier": "Core",
        "keywords": [
          "find median from data stream"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-181-find-median-from-data-stream"
        ]
      },
      {
        "name": "Task scheduler / Greedy with heap",
        "tier": "Important",
        "keywords": [
          "task scheduler",
          "reorganize string"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-177-task-scheduler",
          "prob-459-reorganize-string"
        ]
      }
    ]
  },
  {
    "code": "H",
    "area": "Recursion & Backtracking",
    "patterns": [
      {
        "name": "Subsets & Combinations (Include/Exclude)",
        "tier": "Core",
        "keywords": [
          "subsets",
          "combination sum"
        ],
        "catalogCount": 10,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-121-subsets",
          "prob-122-subsets-ii-with-duplicates",
          "prob-123-combination-sum"
        ]
      },
      {
        "name": "Permutations & Duplicate pruning",
        "tier": "Core",
        "keywords": [
          "permutations"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-272-coin-change-ii-number-of-ways"
        ]
      },
      {
        "name": "Grid backtracking (Word Search, N-Queens)",
        "tier": "Core",
        "keywords": [
          "n-queens",
          "word search",
          "sudoku"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-128-word-search-in-2d-grid",
          "prob-129-n-queens",
          "prob-130-sudoku-solver"
        ]
      },
      {
        "name": "Palindrome partitioning",
        "tier": "Important",
        "keywords": [
          "palindrome partitioning"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-127-palindrome-partitioning",
          "prob-296-palindrome-partitioning-ii-min-cuts",
          "prob-423-palindrome-partitioning-ii-minimum-cuts"
        ]
      },
      {
        "name": "Branch-and-bound pruning",
        "tier": "Important",
        "keywords": [
          "rat in a maze"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-132-rat-in-a-maze-problem"
        ]
      }
    ]
  },
  {
    "code": "I",
    "area": "Graphs",
    "patterns": [
      {
        "name": "Graph representation & BFS/DFS",
        "tier": "Core",
        "keywords": [
          "bfs",
          "dfs",
          "number of provinces",
          "number of islands"
        ],
        "catalogCount": 47,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-128-word-search-in-2d-grid",
          "prob-132-rat-in-a-maze-problem",
          "prob-192-jump-game-ii-minimum-jumps"
        ]
      },
      {
        "name": "Cycle detection (Undirected & Directed)",
        "tier": "Core",
        "keywords": [
          "cycle",
          "course schedule"
        ],
        "catalogCount": 7,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-103-linked-list-cycle-detection",
          "prob-104-linked-list-cycle-ii-find-start-of-cycle",
          "prob-105-find-length-of-loop-in-linked-list"
        ]
      },
      {
        "name": "Topological Sort (Kahn & DFS)",
        "tier": "Core",
        "keywords": [
          "topological sort",
          "alien dictionary"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-235-course-schedule-cycle-detection-in-directed-graph",
          "prob-237-find-eventual-safe-states",
          "prob-238-alien-dictionary"
        ]
      },
      {
        "name": "Bipartite checking (2-coloring)",
        "tier": "Core",
        "keywords": [
          "is graph bipartite"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-234-is-graph-bipartite"
        ]
      },
      {
        "name": "Dijkstra shortest path",
        "tier": "Core",
        "keywords": [
          "dijkstra",
          "shortest path"
        ],
        "catalogCount": 10,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-239-shortest-path-in-directed-acyclic-graph-dag",
          "prob-240-dijkstra-s-algorithm-shortest-path",
          "prob-241-shortest-path-in-binary-matrix"
        ]
      },
      {
        "name": "Bellman-Ford & Negative cycles",
        "tier": "Core",
        "keywords": [
          "bellman ford"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Floyd-Warshall all-pairs shortest path",
        "tier": "Core",
        "keywords": [
          "floyd warshall"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "0-1 BFS",
        "tier": "Important",
        "keywords": [
          "0-1 bfs",
          "minimum effort"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-242-path-with-minimum-effort"
        ]
      },
      {
        "name": "DSU (Disjoint Set Union)",
        "tier": "Core",
        "keywords": [
          "disjoint set",
          "redundant connection"
        ],
        "catalogCount": 6,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-226-number-of-provinces",
          "prob-246-kruskal-s-algorithm-mst-using-dsu",
          "prob-247-redundant-connection"
        ]
      },
      {
        "name": "Kruskal & Prim MST",
        "tier": "Core",
        "keywords": [
          "minimum spanning tree",
          "kruskal",
          "prim"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-7-check-for-prime",
          "prob-245-minimum-spanning-tree-prim-s-algorithm",
          "prob-246-kruskal-s-algorithm-mst-using-dsu"
        ]
      },
      {
        "name": "Tarjan & Kosaraju SCC",
        "tier": "Important",
        "keywords": [
          "strongly connected components",
          "kosaraju",
          "tarjan"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-252-bridges-in-graph-tarjan-s-algorithm",
          "prob-253-strongly-connected-components-kosaraju-s-algorithm",
          "prob-355-articulation-point-in-graph"
        ]
      },
      {
        "name": "Bridges & Articulation points",
        "tier": "Important",
        "keywords": [
          "critical connections",
          "articulation point"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-355-articulation-point-in-graph"
        ]
      },
      {
        "name": "Eulerian path / Hierholzer",
        "tier": "Advanced",
        "keywords": [
          "eulerian path",
          "reconstruct itinerary"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      }
    ]
  },
  {
    "code": "J",
    "area": "Dynamic Programming",
    "patterns": [
      {
        "name": "1D DP (Fibonacci, Climbing Stairs, Robber)",
        "tier": "Core",
        "keywords": [
          "climbing stairs",
          "house robber",
          "frog jump"
        ],
        "catalogCount": 6,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-254-climbing-stairs",
          "prob-255-frog-jump-geek-jump",
          "prob-256-house-robber"
        ]
      },
      {
        "name": "2D Grid DP (Unique Paths, Min Path Sum)",
        "tier": "Core",
        "keywords": [
          "unique paths",
          "minimum path sum"
        ],
        "catalogCount": 4,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-259-unique-paths-in-grid",
          "prob-260-unique-paths-ii-with-obstacles",
          "prob-261-minimum-path-sum-in-grid"
        ]
      },
      {
        "name": "Subsequence / Knapsack (0/1, Unbounded)",
        "tier": "Core",
        "keywords": [
          "knapsack",
          "subset sum",
          "coin change",
          "target sum"
        ],
        "catalogCount": 16,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-183-fractional-knapsack-problem",
          "prob-265-subset-sum-problem",
          "prob-266-partition-equal-subset-sum"
        ]
      },
      {
        "name": "Longest Increasing Subsequence (LIS)",
        "tier": "Core",
        "keywords": [
          "longest increasing subsequence"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-286-longest-increasing-subsequence-lis",
          "prob-287-print-longest-increasing-subsequence",
          "prob-291-number-of-longest-increasing-subsequences"
        ]
      },
      {
        "name": "String DP (LCS, Edit Distance, Palindromes)",
        "tier": "Core",
        "keywords": [
          "longest common subsequence",
          "edit distance",
          "palindromic substring"
        ],
        "catalogCount": 5,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-98-longest-palindromic-substring",
          "prob-274-longest-common-subsequence-lcs",
          "prob-275-print-longest-common-subsequence"
        ]
      },
      {
        "name": "Stock Trading DP (I through IV, Fee, Cooldown)",
        "tier": "Core",
        "keywords": [
          "best time to buy and sell stock"
        ],
        "catalogCount": 6,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-39-best-time-to-buy-and-sell-stock",
          "prob-282-best-time-to-buy-and-sell-stock-ii-infinite-transactions",
          "prob-283-best-time-to-buy-and-sell-stock-iii-at-most-2-transactions"
        ]
      },
      {
        "name": "Partition DP (MCM, Burst Balloons)",
        "tier": "Important",
        "keywords": [
          "matrix chain multiplication",
          "burst balloons"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-292-matrix-chain-multiplication-mcm",
          "prob-294-burst-balloons",
          "prob-464-minimum-number-of-arrows-to-burst-balloons"
        ]
      },
      {
        "name": "Tree DP & Subtree optimal states",
        "tier": "Important",
        "keywords": [
          "tree dp"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Bitmask DP",
        "tier": "Important",
        "keywords": [
          "bitmask dp",
          "travelling salesman"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Digit DP",
        "tier": "Advanced",
        "keywords": [
          "digit dp"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Convex Hull Trick / Divide & Conquer DP",
        "tier": "Optional",
        "keywords": [
          "convex hull trick"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      }
    ]
  },
  {
    "code": "K",
    "area": "Greedy & Intervals",
    "patterns": [
      {
        "name": "Activity Selection & Meeting Rooms",
        "tier": "Core",
        "keywords": [
          "meeting rooms",
          "non-overlapping intervals"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-194-non-overlapping-intervals"
        ]
      },
      {
        "name": "Interval merging & insertion",
        "tier": "Core",
        "keywords": [
          "merge intervals",
          "insert interval"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-195-insert-interval"
        ]
      },
      {
        "name": "Fractional Knapsack / Ratio greedy",
        "tier": "Core",
        "keywords": [
          "fractional knapsack",
          "job sequencing"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-183-fractional-knapsack-problem",
          "prob-189-job-sequencing-problem-with-deadlines"
        ]
      },
      {
        "name": "Jump Game reachability & steps",
        "tier": "Core",
        "keywords": [
          "jump game"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-191-jump-game",
          "prob-192-jump-game-ii-minimum-jumps"
        ]
      },
      {
        "name": "Gas Station circular tour greedy",
        "tier": "Core",
        "keywords": [
          "gas station"
        ],
        "catalogCount": 2,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-193-gas-station-circular-tour",
          "prob-372-minimize-max-distance-to-gas-stations"
        ]
      }
    ]
  },
  {
    "code": "L",
    "area": "Bit Manipulation & Mathematics",
    "patterns": [
      {
        "name": "Bitwise basic properties & power of two",
        "tier": "Core",
        "keywords": [
          "power of two",
          "number of 1 bits"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-137-count-number-of-set-bits-number-of-1-bits"
        ]
      },
      {
        "name": "XOR properties (Single number I/II/III)",
        "tier": "Core",
        "keywords": [
          "single number"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-31-single-number-find-element-appearing-once",
          "prob-141-single-number-ii-every-element-appears-3-times",
          "prob-142-single-number-iii-two-numbers-appearing-once"
        ]
      },
      {
        "name": "Bitmask subset generation",
        "tier": "Core",
        "keywords": [
          "subsets bitmask"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Euclidean GCD & Modular Arithmetic",
        "tier": "Core",
        "keywords": [
          "gcd",
          "modular arithmetic"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-4-gcd-or-hcf-euclidean-algorithm"
        ]
      },
      {
        "name": "Sieve of Eratosthenes & Prime Factorization",
        "tier": "Core",
        "keywords": [
          "sieve",
          "count primes"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      }
    ]
  },
  {
    "code": "M",
    "area": "Tries & Advanced Data Structures",
    "patterns": [
      {
        "name": "Trie Prefix tree insertion & lookup",
        "tier": "Core",
        "keywords": [
          "implement trie",
          "starts with"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-298-implement-trie-prefix-tree",
          "prob-299-implement-trie-ii-prefix-with-counts",
          "prob-426-implement-trie-ii-prefix-tree-with-count"
        ]
      },
      {
        "name": "Word Search II (Trie + Backtracking)",
        "tier": "Important",
        "keywords": [
          "word search ii"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-303-word-search-ii-boggle-with-trie"
        ]
      },
      {
        "name": "Maximum XOR with Trie",
        "tier": "Important",
        "keywords": [
          "maximum xor of two numbers"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-304-maximum-xor-of-two-numbers-in-array"
        ]
      },
      {
        "name": "Segment Tree (Point & Range queries)",
        "tier": "Advanced",
        "keywords": [
          "segment tree",
          "range sum query"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Binary Indexed Tree / Fenwick Tree",
        "tier": "Advanced",
        "keywords": [
          "fenwick tree",
          "binary indexed tree"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-394-number-of-nges-to-the-right"
        ]
      }
    ]
  },
  {
    "code": "N",
    "area": "Interview Execution & Problem-Solving Strategies",
    "patterns": [
      {
        "name": "Two-pointer opposite & same direction",
        "tier": "Core",
        "keywords": [
          "two pointers",
          "opposite direction"
        ],
        "catalogCount": 40,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-11-reverse-an-array",
          "prob-12-check-if-a-string-is-palindrome",
          "prob-24-remove-duplicates-from-sorted-array"
        ]
      },
      {
        "name": "Sliding window fixed & variable size",
        "tier": "Core",
        "keywords": [
          "sliding window"
        ],
        "catalogCount": 27,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-32-longest-subarray-with-sum-k-positives",
          "prob-50-3sum",
          "prob-51-4sum"
        ]
      },
      {
        "name": "Monotonic stack & queue templates",
        "tier": "Core",
        "keywords": [
          "monotonic stack",
          "monotonic queue"
        ],
        "catalogCount": 7,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-149-next-greater-element-i",
          "prob-150-next-greater-element-ii-circular",
          "prob-151-next-smaller-element"
        ]
      },
      {
        "name": "Fast & Slow pointers (Tortoise/Hare)",
        "tier": "Core",
        "keywords": [
          "fast and slow pointers",
          "tortoise and hare"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-103-linked-list-cycle-detection"
        ]
      },
      {
        "name": "In-place state marking & sign inversion",
        "tier": "Core",
        "keywords": [
          "first missing positive",
          "set matrix zeroes"
        ],
        "catalogCount": 1,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-44-set-matrix-zeroes"
        ]
      },
      {
        "name": "Space-time tradeoff analysis",
        "tier": "Core",
        "keywords": [
          "time complexity",
          "space complexity"
        ],
        "catalogCount": 0,
        "coveredIn120Roadmap": false,
        "sampleProblemIds": []
      },
      {
        "name": "Edge cases & Constraint boundaries",
        "tier": "Core",
        "keywords": [
          "corner cases",
          "empty input",
          "overflow"
        ],
        "catalogCount": 3,
        "coveredIn120Roadmap": true,
        "sampleProblemIds": [
          "prob-2-reverse-a-number",
          "prob-72-find-nth-root-of-integer-m",
          "prob-344-maximum-width-of-binary-tree"
        ]
      }
    ]
  }
];

  const EXACT_STREAM_A_120 = [
  {
    "dayNumber": 1,
    "day": 1,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Binary tree basics, depth, invert & level-order traversal",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 1/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 1/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "tree",
      "basics",
      "depth",
      "invert",
      "level",
      "order",
      "traversal"
    ],
    "learningDay": 1,
    "suggestedProblemIds": [
      "prob-197-maximum-depth-of-binary-tree",
      "prob-196-invert-binary-tree",
      "prob-200-same-tree",
      "prob-202-binary-tree-level-order-traversal"
    ],
    "problems": [
      "prob-197-maximum-depth-of-binary-tree",
      "prob-196-invert-binary-tree",
      "prob-200-same-tree",
      "prob-202-binary-tree-level-order-traversal"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 2,
    "day": 2,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Height properties, diameter & symmetric tree",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 2/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 2/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "height",
      "properties",
      "diameter",
      "symmetric",
      "tree"
    ],
    "learningDay": 2,
    "suggestedProblemIds": [
      "prob-199-balanced-binary-tree",
      "prob-198-diameter-of-binary-tree",
      "prob-201-symmetric-tree"
    ],
    "problems": [
      "prob-199-balanced-binary-tree",
      "prob-198-diameter-of-binary-tree",
      "prob-201-symmetric-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 3,
    "day": 3,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Iterative DFS traversals (preorder, inorder & combined)",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 3/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 3/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "iterative",
      "dfs",
      "traversals",
      "preorder",
      "inorder",
      "combined"
    ],
    "learningDay": 3,
    "suggestedProblemIds": [
      "prob-401-iterative-preorder-traversal",
      "prob-402-iterative-inorder-traversal",
      "prob-404-preorder-inorder-and-postorder-in-one-traversal"
    ],
    "problems": [
      "prob-401-iterative-preorder-traversal",
      "prob-402-iterative-inorder-traversal",
      "prob-404-preorder-inorder-and-postorder-in-one-traversal"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 4,
    "day": 4,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Zigzag, boundary & 1-stack postorder traversal",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 4/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 4/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "zigzag",
      "boundary",
      "stack",
      "postorder",
      "traversal"
    ],
    "learningDay": 4,
    "suggestedProblemIds": [
      "prob-203-binary-tree-zigzag-level-order-traversal",
      "prob-204-boundary-traversal-of-binary-tree",
      "prob-403-iterative-postorder-traversal-using-1-stack"
    ],
    "problems": [
      "prob-203-binary-tree-zigzag-level-order-traversal",
      "prob-204-boundary-traversal-of-binary-tree",
      "prob-403-iterative-postorder-traversal-using-1-stack"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 5,
    "day": 5,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Binary tree views (right, top & bottom)",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 5/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 5/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "tree",
      "views",
      "right",
      "top",
      "bottom"
    ],
    "learningDay": 5,
    "suggestedProblemIds": [
      "prob-208-binary-tree-right-side-view",
      "prob-206-top-view-of-binary-tree",
      "prob-207-bottom-view-of-binary-tree"
    ],
    "problems": [
      "prob-208-binary-tree-right-side-view",
      "prob-206-top-view-of-binary-tree",
      "prob-207-bottom-view-of-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 6,
    "day": 6,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Vertical order, root-to-node path & LCA of binary tree",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 6/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 6/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "vertical",
      "order",
      "root",
      "node",
      "path",
      "lca",
      "tree"
    ],
    "learningDay": 6,
    "suggestedProblemIds": [
      "prob-205-vertical-order-traversal-of-a-binary-tree",
      "prob-405-root-to-node-path-in-binary-tree",
      "prob-209-lowest-common-ancestor-of-a-binary-tree"
    ],
    "problems": [
      "prob-205-vertical-order-traversal-of-a-binary-tree",
      "prob-405-root-to-node-path-in-binary-tree",
      "prob-209-lowest-common-ancestor-of-a-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 7,
    "day": 7,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Maximum width & children sum property",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 7/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 7/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "maximum",
      "width",
      "children",
      "sum",
      "property"
    ],
    "learningDay": 7,
    "suggestedProblemIds": [
      "prob-344-maximum-width-of-binary-tree",
      "prob-406-check-for-children-sum-property-in-binary-tree",
      "prob-345-children-sum-property-in-binary-tree"
    ],
    "problems": [
      "prob-344-maximum-width-of-binary-tree",
      "prob-406-check-for-children-sum-property-in-binary-tree",
      "prob-345-children-sum-property-in-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 8,
    "day": 8,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 9,
    "day": 9,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Max path sum, nodes at distance K & burning tree",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 8/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 8/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "max",
      "path",
      "sum",
      "nodes",
      "distance",
      "burning",
      "tree"
    ],
    "learningDay": 8,
    "suggestedProblemIds": [
      "prob-210-binary-tree-maximum-path-sum",
      "prob-346-all-nodes-distance-k-in-binary-tree",
      "prob-347-minimum-time-taken-to-burn-binary-tree-from-a-node"
    ],
    "problems": [
      "prob-210-binary-tree-maximum-path-sum",
      "prob-346-all-nodes-distance-k-in-binary-tree",
      "prob-347-minimum-time-taken-to-burn-binary-tree-from-a-node"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 10,
    "day": 10,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Complete tree node count & tree construction (Pre/Post + Inorder)",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 9/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 9/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "complete",
      "tree",
      "node",
      "count",
      "construction",
      "pre",
      "post",
      "inorder"
    ],
    "learningDay": 9,
    "suggestedProblemIds": [
      "prob-348-count-total-nodes-in-a-complete-binary-tree",
      "prob-211-construct-tree-from-preorder-and-inorder",
      "prob-212-construct-tree-from-postorder-and-inorder"
    ],
    "problems": [
      "prob-348-count-total-nodes-in-a-complete-binary-tree",
      "prob-211-construct-tree-from-preorder-and-inorder",
      "prob-212-construct-tree-from-postorder-and-inorder"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 11,
    "day": 11,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Inorder+postorder build, serialize/deserialize & Morris inorder",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 10/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 10/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "inorder",
      "postorder",
      "build",
      "serialize",
      "deserialize",
      "morris"
    ],
    "learningDay": 10,
    "suggestedProblemIds": [
      "prob-407-construct-binary-tree-from-inorder-and-postorder",
      "prob-213-serialize-and-deserialize-binary-tree",
      "prob-342-morris-inorder-traversal-of-binary-tree"
    ],
    "problems": [
      "prob-407-construct-binary-tree-from-inorder-and-postorder",
      "prob-213-serialize-and-deserialize-binary-tree",
      "prob-342-morris-inorder-traversal-of-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 12,
    "day": 12,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Morris preorder, flatten tree & BST introduction",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 11/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 11/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "morris",
      "preorder",
      "flatten",
      "tree",
      "introduction"
    ],
    "learningDay": 11,
    "suggestedProblemIds": [
      "prob-343-morris-preorder-traversal-of-binary-tree",
      "prob-214-flatten-binary-tree-to-linked-list",
      "prob-408-introduction-to-binary-search-trees"
    ],
    "problems": [
      "prob-343-morris-preorder-traversal-of-binary-tree",
      "prob-214-flatten-binary-tree-to-linked-list",
      "prob-408-introduction-to-binary-search-trees"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 13,
    "day": 13,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "BST search, min/max & ceil/floor",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 12/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 12/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "search",
      "min",
      "max",
      "ceil",
      "floor"
    ],
    "learningDay": 12,
    "suggestedProblemIds": [
      "prob-215-search-in-a-binary-search-tree",
      "prob-409-find-min-max-in-bst",
      "prob-216-ceil-floor-in-a-bst"
    ],
    "problems": [
      "prob-215-search-in-a-binary-search-tree",
      "prob-409-find-min-max-in-bst",
      "prob-216-ceil-floor-in-a-bst"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 14,
    "day": 14,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "BST insert, delete & validation",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 13/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 13/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "insert",
      "delete",
      "validation"
    ],
    "learningDay": 13,
    "suggestedProblemIds": [
      "prob-217-insert-a-given-node-in-bst",
      "prob-218-delete-a-node-in-bst",
      "prob-220-validate-binary-search-tree"
    ],
    "problems": [
      "prob-217-insert-a-given-node-in-bst",
      "prob-218-delete-a-node-in-bst",
      "prob-220-validate-binary-search-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 15,
    "day": 15,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "K-th smallest, LCA in BST & BST from preorder",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 14/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 14/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "smallest",
      "lca",
      "from",
      "preorder"
    ],
    "learningDay": 14,
    "suggestedProblemIds": [
      "prob-219-kth-smallest-element-in-a-bst",
      "prob-221-lowest-common-ancestor-of-a-bst",
      "prob-222-construct-bst-from-preorder-traversal"
    ],
    "problems": [
      "prob-219-kth-smallest-element-in-a-bst",
      "prob-221-lowest-common-ancestor-of-a-bst",
      "prob-222-construct-bst-from-preorder-traversal"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 16,
    "day": 16,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 17,
    "day": 17,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Inorder successor/predecessor & BST iterator",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 15/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 15/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "inorder",
      "successor",
      "predecessor",
      "iterator"
    ],
    "learningDay": 15,
    "suggestedProblemIds": [
      "prob-349-inorder-successor-and-predecessor-in-bst",
      "prob-410-inorder-predecessor-and-successor-in-bst",
      "prob-223-binary-search-tree-iterator"
    ],
    "problems": [
      "prob-349-inorder-successor-and-predecessor-in-bst",
      "prob-410-inorder-predecessor-and-successor-in-bst",
      "prob-223-binary-search-tree-iterator"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 18,
    "day": 18,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Two Sum IV in BST, recover BST & largest BST in binary tree",
    "objectives": "Master tree traversal, recursion patterns, BST operations and path problems (Day 16/16)",
    "objective": "Master tree traversal, recursion patterns, BST operations and path problems (Day 16/16)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "two",
      "sum",
      "recover",
      "largest",
      "tree"
    ],
    "learningDay": 16,
    "suggestedProblemIds": [
      "prob-224-two-sum-iv-input-is-a-bst",
      "prob-225-recover-binary-search-tree",
      "prob-350-largest-bst-in-binary-tree"
    ],
    "problems": [
      "prob-224-two-sum-iv-input-is-a-bst",
      "prob-225-recover-binary-search-tree",
      "prob-350-largest-bst-in-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 1: Binary Trees & BST"
  },
  {
    "dayNumber": 19,
    "day": 19,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 1 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 1/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 1/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 17,
    "suggestedProblemIds": [
      "prob-411-introduction-to-graph-representation-adjacency-matrix-list",
      "prob-226-number-of-provinces",
      "prob-228-flood-fill"
    ],
    "problems": [
      "prob-411-introduction-to-graph-representation-adjacency-matrix-list",
      "prob-226-number-of-provinces",
      "prob-228-flood-fill"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 20,
    "day": 20,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 2 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 2/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 2/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 18,
    "suggestedProblemIds": [
      "prob-227-number-of-islands",
      "prob-229-rotting-oranges",
      "prob-230-0-1-matrix-distance-to-nearest-0"
    ],
    "problems": [
      "prob-227-number-of-islands",
      "prob-229-rotting-oranges",
      "prob-230-0-1-matrix-distance-to-nearest-0"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 21,
    "day": 21,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 3 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 3/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 3/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 19,
    "suggestedProblemIds": [
      "prob-231-surrounded-regions-capture-o-s",
      "prob-232-number-of-enclaves",
      "prob-234-is-graph-bipartite"
    ],
    "problems": [
      "prob-231-surrounded-regions-capture-o-s",
      "prob-232-number-of-enclaves",
      "prob-234-is-graph-bipartite"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 22,
    "day": 22,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 4 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 4/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 4/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 20,
    "suggestedProblemIds": [
      "prob-235-course-schedule-cycle-detection-in-directed-graph",
      "prob-236-course-schedule-ii-task-order",
      "prob-237-find-eventual-safe-states"
    ],
    "problems": [
      "prob-235-course-schedule-cycle-detection-in-directed-graph",
      "prob-236-course-schedule-ii-task-order",
      "prob-237-find-eventual-safe-states"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 23,
    "day": 23,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 5 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 5/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 5/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 21,
    "suggestedProblemIds": [
      "prob-239-shortest-path-in-directed-acyclic-graph-dag",
      "prob-238-alien-dictionary",
      "prob-233-word-ladder"
    ],
    "problems": [
      "prob-239-shortest-path-in-directed-acyclic-graph-dag",
      "prob-238-alien-dictionary",
      "prob-233-word-ladder"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 24,
    "day": 24,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 25,
    "day": 25,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 6 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 6/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 6/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 22,
    "suggestedProblemIds": [
      "prob-240-dijkstra-s-algorithm-shortest-path",
      "prob-241-shortest-path-in-binary-matrix",
      "prob-242-path-with-minimum-effort"
    ],
    "problems": [
      "prob-240-dijkstra-s-algorithm-shortest-path",
      "prob-241-shortest-path-in-binary-matrix",
      "prob-242-path-with-minimum-effort"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 26,
    "day": 26,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 7 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 7/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 7/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 23,
    "suggestedProblemIds": [
      "prob-243-cheapest-flights-within-k-stops",
      "prob-244-network-delay-time",
      "prob-351-minimum-multiplications-to-reach-end"
    ],
    "problems": [
      "prob-243-cheapest-flights-within-k-stops",
      "prob-244-network-delay-time",
      "prob-351-minimum-multiplications-to-reach-end"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 27,
    "day": 27,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 8 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 8/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 8/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 24,
    "suggestedProblemIds": [
      "prob-412-minimum-steps-to-reach-end-by-multiplication",
      "prob-352-number-of-ways-to-arrive-at-destination"
    ],
    "problems": [
      "prob-412-minimum-steps-to-reach-end-by-multiplication",
      "prob-352-number-of-ways-to-arrive-at-destination"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 28,
    "day": 28,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 9 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 9/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 9/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 25,
    "suggestedProblemIds": [
      "prob-353-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold",
      "prob-245-minimum-spanning-tree-prim-s-algorithm"
    ],
    "problems": [
      "prob-353-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold",
      "prob-245-minimum-spanning-tree-prim-s-algorithm"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 29,
    "day": 29,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 10 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 10/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 10/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 26,
    "suggestedProblemIds": [
      "prob-246-kruskal-s-algorithm-mst-using-dsu",
      "prob-247-redundant-connection"
    ],
    "problems": [
      "prob-246-kruskal-s-algorithm-mst-using-dsu",
      "prob-247-redundant-connection"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 30,
    "day": 30,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 11 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 11/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 11/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 27,
    "suggestedProblemIds": [
      "prob-248-number-of-operations-to-make-network-connected",
      "prob-249-most-stones-removed-with-same-row-or-column"
    ],
    "problems": [
      "prob-248-number-of-operations-to-make-network-connected",
      "prob-249-most-stones-removed-with-same-row-or-column"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 31,
    "day": 31,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 12 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 12/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 12/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 28,
    "suggestedProblemIds": [
      "prob-250-accounts-merge",
      "prob-251-making-a-large-island"
    ],
    "problems": [
      "prob-250-accounts-merge",
      "prob-251-making-a-large-island"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 32,
    "day": 32,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 33,
    "day": 33,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 13 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 13/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 13/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 29,
    "suggestedProblemIds": [
      "prob-354-swim-in-rising-water",
      "prob-253-strongly-connected-components-kosaraju-s-algorithm"
    ],
    "problems": [
      "prob-354-swim-in-rising-water",
      "prob-253-strongly-connected-components-kosaraju-s-algorithm"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 34,
    "day": 34,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Graphs — Day 14 of 14",
    "objectives": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 14/14)",
    "objective": "Build graph intuition: BFS/DFS, cycle detection, topological sort, shortest paths (Day 14/14)",
    "keywords": [
      "graphs",
      "day"
    ],
    "learningDay": 30,
    "suggestedProblemIds": [
      "prob-252-bridges-in-graph-tarjan-s-algorithm",
      "prob-355-articulation-point-in-graph"
    ],
    "problems": [
      "prob-252-bridges-in-graph-tarjan-s-algorithm",
      "prob-355-articulation-point-in-graph"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 2: Graphs"
  },
  {
    "dayNumber": 35,
    "day": 35,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 1 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 1/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 1/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 31,
    "suggestedProblemIds": [
      "prob-254-climbing-stairs",
      "prob-255-frog-jump-geek-jump",
      "prob-356-frog-jump-with-k-distance",
      "prob-413-frog-jump-with-k-distances"
    ],
    "problems": [
      "prob-254-climbing-stairs",
      "prob-255-frog-jump-geek-jump",
      "prob-356-frog-jump-with-k-distance",
      "prob-413-frog-jump-with-k-distances"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 36,
    "day": 36,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 2 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 2/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 2/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 32,
    "suggestedProblemIds": [
      "prob-256-house-robber",
      "prob-257-house-robber-ii-circular",
      "prob-258-ninja-s-training-2d-activity-dp",
      "prob-414-ninja-s-training"
    ],
    "problems": [
      "prob-256-house-robber",
      "prob-257-house-robber-ii-circular",
      "prob-258-ninja-s-training-2d-activity-dp",
      "prob-414-ninja-s-training"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 37,
    "day": 37,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 3 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 3/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 3/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 33,
    "suggestedProblemIds": [
      "prob-259-unique-paths-in-grid",
      "prob-260-unique-paths-ii-with-obstacles",
      "prob-261-minimum-path-sum-in-grid",
      "prob-262-triangle-minimum-path-sum"
    ],
    "problems": [
      "prob-259-unique-paths-in-grid",
      "prob-260-unique-paths-ii-with-obstacles",
      "prob-261-minimum-path-sum-in-grid",
      "prob-262-triangle-minimum-path-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 38,
    "day": 38,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 4 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 4/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 4/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 34,
    "suggestedProblemIds": [
      "prob-263-minimum-falling-path-sum",
      "prob-264-cherry-pickup-ii-3d-dp",
      "prob-265-subset-sum-problem",
      "prob-266-partition-equal-subset-sum"
    ],
    "problems": [
      "prob-263-minimum-falling-path-sum",
      "prob-264-cherry-pickup-ii-3d-dp",
      "prob-265-subset-sum-problem",
      "prob-266-partition-equal-subset-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 39,
    "day": 39,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 5 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 5/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 5/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 35,
    "suggestedProblemIds": [
      "prob-268-count-subsets-with-sum-k",
      "prob-357-count-subsets-with-given-difference",
      "prob-416-count-partitions-with-given-difference",
      "prob-269-0-1-knapsack-problem"
    ],
    "problems": [
      "prob-268-count-subsets-with-sum-k",
      "prob-357-count-subsets-with-given-difference",
      "prob-416-count-partitions-with-given-difference",
      "prob-269-0-1-knapsack-problem"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 40,
    "day": 40,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 41,
    "day": 41,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 6 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 6/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 6/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 36,
    "suggestedProblemIds": [
      "prob-270-target-sum",
      "prob-271-coin-change-minimum-coins",
      "prob-272-coin-change-ii-number-of-ways",
      "prob-417-unbounded-knapsack"
    ],
    "problems": [
      "prob-270-target-sum",
      "prob-271-coin-change-minimum-coins",
      "prob-272-coin-change-ii-number-of-ways",
      "prob-417-unbounded-knapsack"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 42,
    "day": 42,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 7 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 7/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 7/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 37,
    "suggestedProblemIds": [
      "prob-418-rod-cutting-problem",
      "prob-273-unbounded-knapsack-rod-cutting",
      "prob-267-partition-array-into-two-arrays-to-minimize-sum-difference",
      "prob-415-partition-set-into-2-subsets-with-min-absolute-sum-difference"
    ],
    "problems": [
      "prob-418-rod-cutting-problem",
      "prob-273-unbounded-knapsack-rod-cutting",
      "prob-267-partition-array-into-two-arrays-to-minimize-sum-difference",
      "prob-415-partition-set-into-2-subsets-with-min-absolute-sum-difference"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 43,
    "day": 43,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 8 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 8/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 8/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 38,
    "suggestedProblemIds": [
      "prob-274-longest-common-subsequence-lcs",
      "prob-275-print-longest-common-subsequence",
      "prob-419-longest-common-substring",
      "prob-276-longest-palindromic-subsequence"
    ],
    "problems": [
      "prob-274-longest-common-subsequence-lcs",
      "prob-275-print-longest-common-subsequence",
      "prob-419-longest-common-substring",
      "prob-276-longest-palindromic-subsequence"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 44,
    "day": 44,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 9 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 9/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 9/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 39,
    "suggestedProblemIds": [
      "prob-277-minimum-insertions-to-make-string-palindrome",
      "prob-420-minimum-insertions-deletions-to-convert-string-a-to-b",
      "prob-278-shortest-common-supersequence",
      "prob-279-distinct-subsequences"
    ],
    "problems": [
      "prob-277-minimum-insertions-to-make-string-palindrome",
      "prob-420-minimum-insertions-deletions-to-convert-string-a-to-b",
      "prob-278-shortest-common-supersequence",
      "prob-279-distinct-subsequences"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 45,
    "day": 45,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 10 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 10/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 10/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 40,
    "suggestedProblemIds": [
      "prob-280-edit-distance",
      "prob-281-wildcard-matching",
      "prob-282-best-time-to-buy-and-sell-stock-ii-infinite-transactions",
      "prob-421-best-time-to-buy-and-sell-stock-with-transaction-fee"
    ],
    "problems": [
      "prob-280-edit-distance",
      "prob-281-wildcard-matching",
      "prob-282-best-time-to-buy-and-sell-stock-ii-infinite-transactions",
      "prob-421-best-time-to-buy-and-sell-stock-with-transaction-fee"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 46,
    "day": 46,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 11 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 11/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 11/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 41,
    "suggestedProblemIds": [
      "prob-285-best-time-to-buy-and-sell-stock-with-cooldown",
      "prob-283-best-time-to-buy-and-sell-stock-iii-at-most-2-transactions",
      "prob-284-best-time-to-buy-and-sell-stock-iv-at-most-k-transactions",
      "prob-286-longest-increasing-subsequence-lis"
    ],
    "problems": [
      "prob-285-best-time-to-buy-and-sell-stock-with-cooldown",
      "prob-283-best-time-to-buy-and-sell-stock-iii-at-most-2-transactions",
      "prob-284-best-time-to-buy-and-sell-stock-iv-at-most-k-transactions",
      "prob-286-longest-increasing-subsequence-lis"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 47,
    "day": 47,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 12 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 12/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 12/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 42,
    "suggestedProblemIds": [
      "prob-287-print-longest-increasing-subsequence",
      "prob-288-largest-divisible-subset",
      "prob-289-longest-string-chain",
      "prob-290-longest-bitonic-subsequence"
    ],
    "problems": [
      "prob-287-print-longest-increasing-subsequence",
      "prob-288-largest-divisible-subset",
      "prob-289-longest-string-chain",
      "prob-290-longest-bitonic-subsequence"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 48,
    "day": 48,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 49,
    "day": 49,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 13 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 13/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 13/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 43,
    "suggestedProblemIds": [
      "prob-291-number-of-longest-increasing-subsequences",
      "prob-358-maximum-profit-in-job-scheduling",
      "prob-292-matrix-chain-multiplication-mcm",
      "prob-293-cost-to-cut-a-stick"
    ],
    "problems": [
      "prob-291-number-of-longest-increasing-subsequences",
      "prob-358-maximum-profit-in-job-scheduling",
      "prob-292-matrix-chain-multiplication-mcm",
      "prob-293-cost-to-cut-a-stick"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 50,
    "day": 50,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 14 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 14/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 14/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 44,
    "suggestedProblemIds": [
      "prob-422-minimum-cost-to-cut-a-stick",
      "prob-294-burst-balloons",
      "prob-295-evaluate-boolean-expression-to-true",
      "prob-297-partition-array-for-maximum-sum"
    ],
    "problems": [
      "prob-422-minimum-cost-to-cut-a-stick",
      "prob-294-burst-balloons",
      "prob-295-evaluate-boolean-expression-to-true",
      "prob-297-partition-array-for-maximum-sum"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 51,
    "day": 51,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Dynamic Programming — Day 15 of 15",
    "objectives": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 15/15)",
    "objective": "Develop DP problem-solving: state design, memoization, tabulation patterns (Day 15/15)",
    "keywords": [
      "dynamic",
      "programming",
      "day"
    ],
    "learningDay": 45,
    "suggestedProblemIds": [
      "prob-296-palindrome-partitioning-ii-min-cuts",
      "prob-423-palindrome-partitioning-ii-minimum-cuts",
      "prob-425-count-square-submatrices-with-all-ones",
      "prob-424-maximum-rectangle-area-with-all-1s-in-binary-matrix"
    ],
    "problems": [
      "prob-296-palindrome-partitioning-ii-min-cuts",
      "prob-423-palindrome-partitioning-ii-minimum-cuts",
      "prob-425-count-square-submatrices-with-all-ones",
      "prob-424-maximum-rectangle-area-with-all-1s-in-binary-matrix"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 3: Dynamic Programming"
  },
  {
    "dayNumber": 52,
    "day": 52,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 1 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 1/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 1/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 46,
    "suggestedProblemIds": [
      "prob-182-assign-cookies",
      "prob-185-lemonade-change"
    ],
    "problems": [
      "prob-182-assign-cookies",
      "prob-185-lemonade-change"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 53,
    "day": 53,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 2 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 2/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 2/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 47,
    "suggestedProblemIds": [
      "prob-184-find-minimum-number-of-coins",
      "prob-400-find-minimum-number-of-coins-greedy"
    ],
    "problems": [
      "prob-184-find-minimum-number-of-coins",
      "prob-400-find-minimum-number-of-coins-greedy"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 54,
    "day": 54,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 3 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 3/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 3/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 48,
    "suggestedProblemIds": [
      "prob-187-n-meetings-in-one-room",
      "prob-183-fractional-knapsack-problem"
    ],
    "problems": [
      "prob-187-n-meetings-in-one-room",
      "prob-183-fractional-knapsack-problem"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 55,
    "day": 55,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 4 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 4/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 4/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 49,
    "suggestedProblemIds": [
      "prob-188-minimum-platforms-required-for-railway",
      "prob-189-job-sequencing-problem-with-deadlines"
    ],
    "problems": [
      "prob-188-minimum-platforms-required-for-railway",
      "prob-189-job-sequencing-problem-with-deadlines"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 56,
    "day": 56,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 57,
    "day": 57,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 5 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 5/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 5/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 50,
    "suggestedProblemIds": [
      "prob-191-jump-game",
      "prob-192-jump-game-ii-minimum-jumps"
    ],
    "problems": [
      "prob-191-jump-game",
      "prob-192-jump-game-ii-minimum-jumps"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 58,
    "day": 58,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 6 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 6/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 6/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 51,
    "suggestedProblemIds": [
      "prob-193-gas-station-circular-tour",
      "prob-186-valid-parenthesis-string-with-wildcard"
    ],
    "problems": [
      "prob-193-gas-station-circular-tour",
      "prob-186-valid-parenthesis-string-with-wildcard"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 59,
    "day": 59,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 7 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 7/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 7/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 52,
    "suggestedProblemIds": [
      "prob-195-insert-interval",
      "prob-194-non-overlapping-intervals"
    ],
    "problems": [
      "prob-195-insert-interval",
      "prob-194-non-overlapping-intervals"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 60,
    "day": 60,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 8 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 8/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 8/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 53,
    "suggestedProblemIds": [
      "prob-464-minimum-number-of-arrows-to-burst-balloons",
      "prob-467-maximum-length-of-pair-chain"
    ],
    "problems": [
      "prob-464-minimum-number-of-arrows-to-burst-balloons",
      "prob-467-maximum-length-of-pair-chain"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 61,
    "day": 61,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 9 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 9/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 9/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 54,
    "suggestedProblemIds": [
      "prob-465-video-stitching",
      "prob-466-minimum-deletions-to-make-character-frequencies-unique"
    ],
    "problems": [
      "prob-465-video-stitching",
      "prob-466-minimum-deletions-to-make-character-frequencies-unique"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 62,
    "day": 62,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 10 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 10/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 10/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 55,
    "suggestedProblemIds": [
      "prob-468-queue-reconstruction-by-height",
      "prob-190-candy-distribute-minimum-candies"
    ],
    "problems": [
      "prob-468-queue-reconstruction-by-height",
      "prob-190-candy-distribute-minimum-candies"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 63,
    "day": 63,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Greedy & Intervals — Day 11 of 11",
    "objectives": "Apply greedy thinking: sorting-based decisions, interval problems (Day 11/11)",
    "objective": "Apply greedy thinking: sorting-based decisions, interval problems (Day 11/11)",
    "keywords": [
      "greedy",
      "intervals",
      "day"
    ],
    "learningDay": 56,
    "suggestedProblemIds": [
      "prob-469-patching-array"
    ],
    "problems": [
      "prob-469-patching-array"
    ],
    "targetCount": 1,
    "estimatedMinutes": 45,
    "priority": "high",
    "required": true,
    "phase": "Phase 4: Greedy & Intervals"
  },
  {
    "dayNumber": 64,
    "day": 64,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 65,
    "day": 65,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 1 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 1/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 1/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 57,
    "suggestedProblemIds": [
      "prob-384-generate-all-binary-strings-without-consecutive-1s",
      "prob-120-generate-parentheses"
    ],
    "problems": [
      "prob-384-generate-all-binary-strings-without-consecutive-1s",
      "prob-120-generate-parentheses"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 66,
    "day": 66,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 2 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 2/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 2/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 58,
    "suggestedProblemIds": [
      "prob-121-subsets",
      "prob-385-count-subsequences-with-sum-k"
    ],
    "problems": [
      "prob-121-subsets",
      "prob-385-count-subsequences-with-sum-k"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 67,
    "day": 67,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 3 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 3/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 3/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 59,
    "suggestedProblemIds": [
      "prob-122-subsets-ii-with-duplicates",
      "prob-470-letter-case-permutation"
    ],
    "problems": [
      "prob-122-subsets-ii-with-duplicates",
      "prob-470-letter-case-permutation"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 68,
    "day": 68,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 4 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 4/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 4/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 60,
    "suggestedProblemIds": [
      "prob-123-combination-sum",
      "prob-124-combination-sum-ii-no-duplicates-1-use"
    ],
    "problems": [
      "prob-123-combination-sum",
      "prob-124-combination-sum-ii-no-duplicates-1-use"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 69,
    "day": 69,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 5 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 5/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 5/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 61,
    "suggestedProblemIds": [
      "prob-125-combination-sum-iii",
      "prob-126-letter-combinations-of-a-phone-number"
    ],
    "problems": [
      "prob-125-combination-sum-iii",
      "prob-126-letter-combinations-of-a-phone-number"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 70,
    "day": 70,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 6 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 6/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 6/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 62,
    "suggestedProblemIds": [
      "prob-471-restore-ip-addresses",
      "prob-127-palindrome-partitioning"
    ],
    "problems": [
      "prob-471-restore-ip-addresses",
      "prob-127-palindrome-partitioning"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 71,
    "day": 71,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 7 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 7/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 7/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 63,
    "suggestedProblemIds": [
      "prob-128-word-search-in-2d-grid",
      "prob-132-rat-in-a-maze-problem"
    ],
    "problems": [
      "prob-128-word-search-in-2d-grid",
      "prob-132-rat-in-a-maze-problem"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 72,
    "day": 72,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 73,
    "day": 73,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 8 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 8/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 8/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 64,
    "suggestedProblemIds": [
      "prob-131-m-coloring-problem",
      "prob-473-matchsticks-to-square"
    ],
    "problems": [
      "prob-131-m-coloring-problem",
      "prob-473-matchsticks-to-square"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 74,
    "day": 74,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 9 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 9/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 9/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 65,
    "suggestedProblemIds": [
      "prob-474-partition-to-k-equal-sum-subsets",
      "prob-129-n-queens"
    ],
    "problems": [
      "prob-474-partition-to-k-equal-sum-subsets",
      "prob-129-n-queens"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 75,
    "day": 75,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 10 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 10/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 10/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 66,
    "suggestedProblemIds": [
      "prob-130-sudoku-solver",
      "prob-386-expression-add-operators"
    ],
    "problems": [
      "prob-130-sudoku-solver",
      "prob-386-expression-add-operators"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 76,
    "day": 76,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion & Backtracking — Day 11 of 11",
    "objectives": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 11/11)",
    "objective": "Strengthen recursion: subset/permutation generation, constraint-based backtracking (Day 11/11)",
    "keywords": [
      "recursion",
      "backtracking",
      "day"
    ],
    "learningDay": 67,
    "suggestedProblemIds": [
      "prob-472-word-break-ii-all-sentences",
      "prob-133-word-break-ii-print-all-sentences"
    ],
    "problems": [
      "prob-472-word-break-ii-all-sentences",
      "prob-133-word-break-ii-print-all-sentences"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Recursion"
  },
  {
    "dayNumber": 77,
    "day": 77,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 1 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 1/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 1/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 68,
    "suggestedProblemIds": [
      "prob-396-check-if-an-array-represents-a-min-heap",
      "prob-397-convert-min-heap-to-max-heap",
      "prob-458-last-stone-weight",
      "prob-399-replace-each-array-element-by-its-corresponding-rank"
    ],
    "problems": [
      "prob-396-check-if-an-array-represents-a-min-heap",
      "prob-397-convert-min-heap-to-max-heap",
      "prob-458-last-stone-weight",
      "prob-399-replace-each-array-element-by-its-corresponding-rank"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 78,
    "day": 78,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 2 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 2/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 2/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 69,
    "suggestedProblemIds": [
      "prob-457-kth-largest-element-in-a-stream",
      "prob-172-kth-largest-element-in-an-array",
      "prob-173-kth-smallest-element-in-an-array",
      "prob-398-sort-a-k-sorted-array-nearly-sorted-array"
    ],
    "problems": [
      "prob-457-kth-largest-element-in-a-stream",
      "prob-172-kth-largest-element-in-an-array",
      "prob-173-kth-smallest-element-in-an-array",
      "prob-398-sort-a-k-sorted-array-nearly-sorted-array"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 79,
    "day": 79,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 3 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 3/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 3/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 70,
    "suggestedProblemIds": [
      "prob-174-sort-k-sorted-nearly-sorted-array",
      "prob-175-k-closest-points-to-origin",
      "prob-176-top-k-frequent-elements",
      "prob-460-find-k-pairs-with-smallest-sums"
    ],
    "problems": [
      "prob-174-sort-k-sorted-nearly-sorted-array",
      "prob-175-k-closest-points-to-origin",
      "prob-176-top-k-frequent-elements",
      "prob-460-find-k-pairs-with-smallest-sums"
    ],
    "targetCount": 4,
    "estimatedMinutes": 120,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 80,
    "day": 80,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 81,
    "day": 81,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 4 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 4/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 4/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 71,
    "suggestedProblemIds": [
      "prob-459-reorganize-string",
      "prob-177-task-scheduler",
      "prob-178-hands-of-straights"
    ],
    "problems": [
      "prob-459-reorganize-string",
      "prob-177-task-scheduler",
      "prob-178-hands-of-straights"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 82,
    "day": 82,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 5 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 5/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 5/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 72,
    "suggestedProblemIds": [
      "prob-462-seat-reservation-manager",
      "prob-179-design-twitter",
      "prob-180-merge-k-sorted-lists"
    ],
    "problems": [
      "prob-462-seat-reservation-manager",
      "prob-179-design-twitter",
      "prob-180-merge-k-sorted-lists"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 83,
    "day": 83,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap / Priority Queue — Day 6 of 6",
    "objectives": "Use heaps for K-th element, streaming, and priority-based problems (Day 6/6)",
    "objective": "Use heaps for K-th element, streaming, and priority-based problems (Day 6/6)",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "day"
    ],
    "learningDay": 73,
    "suggestedProblemIds": [
      "prob-181-find-median-from-data-stream",
      "prob-461-ipo-maximize-capital",
      "prob-463-minimum-number-of-refueling-stops"
    ],
    "problems": [
      "prob-181-find-median-from-data-stream",
      "prob-461-ipo-maximize-capital",
      "prob-463-minimum-number-of-refueling-stops"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Heaps"
  },
  {
    "dayNumber": 84,
    "day": 84,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 1 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 1/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 1/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 74,
    "suggestedProblemIds": [
      "prob-298-implement-trie-prefix-tree",
      "prob-299-implement-trie-ii-prefix-with-counts",
      "prob-426-implement-trie-ii-prefix-tree-with-count"
    ],
    "problems": [
      "prob-298-implement-trie-prefix-tree",
      "prob-299-implement-trie-ii-prefix-with-counts",
      "prob-426-implement-trie-ii-prefix-tree-with-count"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 85,
    "day": 85,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 2 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 2/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 2/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 75,
    "suggestedProblemIds": [
      "prob-300-complete-string-longest-string-with-all-prefixes",
      "prob-427-longest-word-with-all-prefixes-complete-string",
      "prob-302-design-add-and-search-words"
    ],
    "problems": [
      "prob-300-complete-string-longest-string-with-all-prefixes",
      "prob-427-longest-word-with-all-prefixes-complete-string",
      "prob-302-design-add-and-search-words"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 86,
    "day": 86,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 3 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 3/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 3/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 76,
    "suggestedProblemIds": [
      "prob-475-design-add-and-search-words-data-structure",
      "prob-476-replace-words-prefix-root-replacement",
      "prob-301-count-distinct-substrings"
    ],
    "problems": [
      "prob-475-design-add-and-search-words-data-structure",
      "prob-476-replace-words-prefix-root-replacement",
      "prob-301-count-distinct-substrings"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 87,
    "day": 87,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 4 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 4/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 4/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 77,
    "suggestedProblemIds": [
      "prob-428-number-of-distinct-substrings-in-a-string",
      "prob-304-maximum-xor-of-two-numbers-in-array",
      "prob-305-maximum-xor-with-an-element-from-array"
    ],
    "problems": [
      "prob-428-number-of-distinct-substrings-in-a-string",
      "prob-304-maximum-xor-of-two-numbers-in-array",
      "prob-305-maximum-xor-with-an-element-from-array"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 88,
    "day": 88,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Weekly Consolidation & Backlog Recovery",
    "objectives": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "objective": "Buffer day: consolidate, recover backlog, review weak areas, rest.",
    "keywords": [
      "buffer",
      "consolidation",
      "backlog",
      "review"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "bufferReason": "Weekly consolidation & backlog recovery",
    "bufferTasks": [
      "Review any incomplete problems from the past week",
      "Reattempt problems marked as \"Again\" or \"Hard\" in SRS",
      "Read editorials for problems you struggled with",
      "Light revision: skim notes on current topic concepts",
      "Optional: attempt 1-2 easy problems from a weak area"
    ],
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 89,
    "day": 89,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 5 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 5/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 5/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 78,
    "suggestedProblemIds": [
      "prob-429-maximum-xor-with-an-element-from-array-offline-queries",
      "prob-303-word-search-ii-boggle-with-trie",
      "prob-477-concatenated-words"
    ],
    "problems": [
      "prob-429-maximum-xor-with-an-element-from-array-offline-queries",
      "prob-303-word-search-ii-boggle-with-trie",
      "prob-477-concatenated-words"
    ],
    "targetCount": 3,
    "estimatedMinutes": 95,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 90,
    "day": 90,
    "dayType": "learning",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Tries",
    "subtopic": "Tries — Day 6 of 6",
    "objectives": "Build and query tries for prefix/string problems and XOR optimization (Day 6/6)",
    "objective": "Build and query tries for prefix/string problems and XOR optimization (Day 6/6)",
    "keywords": [
      "tries",
      "day"
    ],
    "learningDay": 79,
    "suggestedProblemIds": [
      "prob-478-stream-of-characters",
      "prob-479-prefix-and-suffix-search"
    ],
    "problems": [
      "prob-478-stream-of-characters",
      "prob-479-prefix-and-suffix-search"
    ],
    "targetCount": 2,
    "estimatedMinutes": 70,
    "priority": "high",
    "required": true,
    "phase": "Phase 5: Remaining Patterns — Tries"
  },
  {
    "dayNumber": 91,
    "day": 91,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Traversals & Fundamentals Review",
    "objectives": "Re-solidify tree traversals, height, diameter patterns",
    "objective": "Re-solidify tree traversals, height, diameter patterns",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "traversals",
      "fundamentals",
      "review"
    ],
    "suggestedProblemIds": [
      "prob-197-maximum-depth-of-binary-tree",
      "prob-198-diameter-of-binary-tree",
      "prob-202-binary-tree-level-order-traversal"
    ],
    "problems": [
      "prob-197-maximum-depth-of-binary-tree",
      "prob-198-diameter-of-binary-tree",
      "prob-202-binary-tree-level-order-traversal"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 92,
    "day": 92,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Tree Construction & Views",
    "objectives": "Tree construction from traversals, views (left/right/top/bottom)",
    "objective": "Tree construction from traversals, views (left/right/top/bottom)",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "tree",
      "construction",
      "views"
    ],
    "suggestedProblemIds": [
      "prob-211-construct-tree-from-preorder-and-inorder",
      "prob-206-top-view-of-binary-tree",
      "prob-208-binary-tree-right-side-view"
    ],
    "problems": [
      "prob-211-construct-tree-from-preorder-and-inorder",
      "prob-206-top-view-of-binary-tree",
      "prob-208-binary-tree-right-side-view"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 93,
    "day": 93,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "BST Operations & Paths",
    "objectives": "BST search/insert/delete, LCA, path sum patterns",
    "objective": "BST search/insert/delete, LCA, path sum patterns",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "operations",
      "paths"
    ],
    "suggestedProblemIds": [
      "prob-218-delete-a-node-in-bst",
      "prob-220-validate-binary-search-tree",
      "prob-209-lowest-common-ancestor-of-a-binary-tree"
    ],
    "problems": [
      "prob-218-delete-a-node-in-bst",
      "prob-220-validate-binary-search-tree",
      "prob-209-lowest-common-ancestor-of-a-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 94,
    "day": 94,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Trees & BST",
    "subtopic": "Hard Tree Patterns",
    "objectives": "Serialize/deserialize, Morris traversal, advanced BST",
    "objective": "Serialize/deserialize, Morris traversal, advanced BST",
    "keywords": [
      "binary",
      "trees",
      "bst",
      "hard",
      "tree",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-213-serialize-and-deserialize-binary-tree",
      "prob-342-morris-inorder-traversal-of-binary-tree",
      "prob-350-largest-bst-in-binary-tree"
    ],
    "problems": [
      "prob-213-serialize-and-deserialize-binary-tree",
      "prob-342-morris-inorder-traversal-of-binary-tree",
      "prob-350-largest-bst-in-binary-tree"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 95,
    "day": 95,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "BFS/DFS & Connected Components",
    "objectives": "Graph traversal patterns, island problems, component counting",
    "objective": "Graph traversal patterns, island problems, component counting",
    "keywords": [
      "graphs",
      "bfs",
      "dfs",
      "connected",
      "components"
    ],
    "suggestedProblemIds": [
      "prob-226-number-of-provinces",
      "prob-227-number-of-islands",
      "prob-229-rotting-oranges"
    ],
    "problems": [
      "prob-226-number-of-provinces",
      "prob-227-number-of-islands",
      "prob-229-rotting-oranges"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 96,
    "day": 96,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Cycle Detection & Topological Sort",
    "objectives": "Directed/undirected cycle detection, topo-sort applications",
    "objective": "Directed/undirected cycle detection, topo-sort applications",
    "keywords": [
      "graphs",
      "cycle",
      "detection",
      "topological",
      "sort"
    ],
    "suggestedProblemIds": [
      "prob-234-is-graph-bipartite",
      "prob-235-course-schedule-cycle-detection-in-directed-graph",
      "prob-236-course-schedule-ii-task-order"
    ],
    "problems": [
      "prob-234-is-graph-bipartite",
      "prob-235-course-schedule-cycle-detection-in-directed-graph",
      "prob-236-course-schedule-ii-task-order"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 97,
    "day": 97,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "Shortest Paths & Weighted Graphs",
    "objectives": "Dijkstra, Bellman-Ford, Floyd-Warshall patterns",
    "objective": "Dijkstra, Bellman-Ford, Floyd-Warshall patterns",
    "keywords": [
      "graphs",
      "shortest",
      "paths",
      "weighted"
    ],
    "suggestedProblemIds": [
      "prob-240-dijkstra-s-algorithm-shortest-path",
      "prob-242-path-with-minimum-effort",
      "prob-243-cheapest-flights-within-k-stops"
    ],
    "problems": [
      "prob-240-dijkstra-s-algorithm-shortest-path",
      "prob-242-path-with-minimum-effort",
      "prob-243-cheapest-flights-within-k-stops"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 98,
    "day": 98,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Graphs",
    "subtopic": "DSU & Advanced Graph Patterns",
    "objectives": "Union-Find, MST (Kruskal/Prim), SCC (Kosaraju)",
    "objective": "Union-Find, MST (Kruskal/Prim), SCC (Kosaraju)",
    "keywords": [
      "graphs",
      "dsu",
      "advanced",
      "graph",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-245-minimum-spanning-tree-prim-s-algorithm",
      "prob-246-kruskal-s-algorithm-mst-using-dsu",
      "prob-253-strongly-connected-components-kosaraju-s-algorithm"
    ],
    "problems": [
      "prob-245-minimum-spanning-tree-prim-s-algorithm",
      "prob-246-kruskal-s-algorithm-mst-using-dsu",
      "prob-253-strongly-connected-components-kosaraju-s-algorithm"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 99,
    "day": 99,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "1D DP & Classic Problems",
    "objectives": "Fibonacci variants, house robber, climbing stairs state design",
    "objective": "Fibonacci variants, house robber, climbing stairs state design",
    "keywords": [
      "dynamic",
      "programming",
      "classic",
      "problems"
    ],
    "suggestedProblemIds": [
      "prob-254-climbing-stairs",
      "prob-256-house-robber",
      "prob-257-house-robber-ii-circular"
    ],
    "problems": [
      "prob-254-climbing-stairs",
      "prob-256-house-robber",
      "prob-257-house-robber-ii-circular"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "easy",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 100,
    "day": 100,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Grid DP & Subsequences",
    "objectives": "Unique paths, min path sum, LCS, LIS patterns",
    "objective": "Unique paths, min path sum, LCS, LIS patterns",
    "keywords": [
      "dynamic",
      "programming",
      "grid",
      "subsequences"
    ],
    "suggestedProblemIds": [
      "prob-259-unique-paths-in-grid",
      "prob-261-minimum-path-sum-in-grid",
      "prob-286-longest-increasing-subsequence-lis"
    ],
    "problems": [
      "prob-259-unique-paths-in-grid",
      "prob-261-minimum-path-sum-in-grid",
      "prob-286-longest-increasing-subsequence-lis"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 101,
    "day": 101,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Knapsack Variants",
    "objectives": "0/1 knapsack, unbounded knapsack, partition equal subset sum",
    "objective": "0/1 knapsack, unbounded knapsack, partition equal subset sum",
    "keywords": [
      "dynamic",
      "programming",
      "knapsack",
      "variants"
    ],
    "suggestedProblemIds": [
      "prob-266-partition-equal-subset-sum",
      "prob-269-0-1-knapsack-problem",
      "prob-417-unbounded-knapsack"
    ],
    "problems": [
      "prob-266-partition-equal-subset-sum",
      "prob-269-0-1-knapsack-problem",
      "prob-417-unbounded-knapsack"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 102,
    "day": 102,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "String DP",
    "objectives": "Edit distance, regex matching, palindrome DP",
    "objective": "Edit distance, regex matching, palindrome DP",
    "keywords": [
      "dynamic",
      "programming",
      "string"
    ],
    "suggestedProblemIds": [
      "prob-274-longest-common-subsequence-lcs",
      "prob-280-edit-distance",
      "prob-281-wildcard-matching"
    ],
    "problems": [
      "prob-274-longest-common-subsequence-lcs",
      "prob-280-edit-distance",
      "prob-281-wildcard-matching"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 103,
    "day": 103,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Dynamic Programming",
    "subtopic": "Partition DP & Advanced",
    "objectives": "Matrix chain, burst balloons, DP on trees",
    "objective": "Matrix chain, burst balloons, DP on trees",
    "keywords": [
      "dynamic",
      "programming",
      "partition",
      "advanced"
    ],
    "suggestedProblemIds": [
      "prob-292-matrix-chain-multiplication-mcm",
      "prob-294-burst-balloons",
      "prob-296-palindrome-partitioning-ii-min-cuts"
    ],
    "problems": [
      "prob-292-matrix-chain-multiplication-mcm",
      "prob-294-burst-balloons",
      "prob-296-palindrome-partitioning-ii-min-cuts"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 104,
    "day": 104,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Interval Greedy Review",
    "objectives": "Activity selection, interval scheduling, jump game patterns",
    "objective": "Activity selection, interval scheduling, jump game patterns",
    "keywords": [
      "greedy",
      "intervals",
      "interval",
      "review"
    ],
    "suggestedProblemIds": [
      "prob-187-n-meetings-in-one-room",
      "prob-191-jump-game",
      "prob-194-non-overlapping-intervals"
    ],
    "problems": [
      "prob-187-n-meetings-in-one-room",
      "prob-191-jump-game",
      "prob-194-non-overlapping-intervals"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 105,
    "day": 105,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Binary Search on Answer",
    "objectives": "Search space reduction, capacity problems, peak finding",
    "objective": "Search space reduction, capacity problems, peak finding",
    "keywords": [
      "binary",
      "search",
      "answer"
    ],
    "suggestedProblemIds": [
      "prob-73-koko-eating-bananas",
      "prob-76-capacity-to-ship-packages-within-d-days",
      "prob-70-find-peak-element"
    ],
    "problems": [
      "prob-73-koko-eating-bananas",
      "prob-76-capacity-to-ship-packages-within-d-days",
      "prob-70-find-peak-element"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 106,
    "day": 106,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Greedy & Intervals",
    "subtopic": "Hard Greedy Patterns",
    "objectives": "Candy problem, gas station, task scheduler patterns",
    "objective": "Candy problem, gas station, task scheduler patterns",
    "keywords": [
      "greedy",
      "intervals",
      "hard",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-190-candy-distribute-minimum-candies",
      "prob-193-gas-station-circular-tour",
      "prob-192-jump-game-ii-minimum-jumps"
    ],
    "problems": [
      "prob-190-candy-distribute-minimum-candies",
      "prob-193-gas-station-circular-tour",
      "prob-192-jump-game-ii-minimum-jumps"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 107,
    "day": 107,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Two Pointers & Prefix Sum",
    "objectives": "Kadane, prefix-sum, two-pointer review",
    "objective": "Kadane, prefix-sum, two-pointer review",
    "keywords": [
      "arrays",
      "hashing",
      "two",
      "pointers",
      "prefix",
      "sum"
    ],
    "suggestedProblemIds": [
      "prob-37-maximum-subarray-kadane-s-algorithm",
      "prob-32-longest-subarray-with-sum-k-positives",
      "prob-41-next-permutation"
    ],
    "problems": [
      "prob-37-maximum-subarray-kadane-s-algorithm",
      "prob-32-longest-subarray-with-sum-k-positives",
      "prob-41-next-permutation"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 108,
    "day": 108,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Hashing Patterns",
    "objectives": "HashMap/HashSet tricks, count frequencies, subarrays",
    "objective": "HashMap/HashSet tricks, count frequencies, subarrays",
    "keywords": [
      "arrays",
      "hashing",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-34-two-sum",
      "prob-43-longest-consecutive-sequence",
      "prob-47-count-subarray-sum-equals-k"
    ],
    "problems": [
      "prob-34-two-sum",
      "prob-43-longest-consecutive-sequence",
      "prob-47-count-subarray-sum-equals-k"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 109,
    "day": 109,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Variable Window Patterns",
    "objectives": "Longest subarray, minimum window substring, at most K patterns",
    "objective": "Longest subarray, minimum window substring, at most K patterns",
    "keywords": [
      "sliding",
      "window",
      "two",
      "pointers",
      "variable",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-162-longest-substring-without-repeating-characters",
      "prob-165-longest-repeating-character-replacement",
      "prob-171-minimum-window-substring"
    ],
    "problems": [
      "prob-162-longest-substring-without-repeating-characters",
      "prob-165-longest-repeating-character-replacement",
      "prob-171-minimum-window-substring"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 110,
    "day": 110,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Classic LL Patterns",
    "objectives": "Reverse LL, cycle detection, merge sorted lists",
    "objective": "Reverse LL, cycle detection, merge sorted lists",
    "keywords": [
      "linked",
      "list",
      "classic",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-102-reverse-linked-list",
      "prob-104-linked-list-cycle-ii-find-start-of-cycle",
      "prob-108-remove-nth-node-from-end-of-list"
    ],
    "problems": [
      "prob-102-reverse-linked-list",
      "prob-104-linked-list-cycle-ii-find-start-of-cycle",
      "prob-108-remove-nth-node-from-end-of-list"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 111,
    "day": 111,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Monotonic Stack Patterns",
    "objectives": "NGE, largest rectangle in histogram, stock span",
    "objective": "NGE, largest rectangle in histogram, stock span",
    "keywords": [
      "stack",
      "queue",
      "monotonic",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-150-next-greater-element-ii-circular",
      "prob-160-online-stock-span",
      "prob-157-largest-rectangle-in-histogram"
    ],
    "problems": [
      "prob-150-next-greater-element-ii-circular",
      "prob-160-online-stock-span",
      "prob-157-largest-rectangle-in-histogram"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 112,
    "day": 112,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Hard LL Patterns",
    "objectives": "LRU cache, copy list with random pointer, flatten",
    "objective": "LRU cache, copy list with random pointer, flatten",
    "keywords": [
      "linked",
      "list",
      "hard",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-118-lru-cache",
      "prob-117-copy-list-with-random-pointer"
    ],
    "problems": [
      "prob-118-lru-cache",
      "prob-117-copy-list-with-random-pointer"
    ],
    "targetCount": 2,
    "estimatedMinutes": 75,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 113,
    "day": 113,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Heap Patterns Review",
    "objectives": "K-th largest, merge K lists, sliding window max",
    "objective": "K-th largest, merge K lists, sliding window max",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "patterns",
      "review"
    ],
    "suggestedProblemIds": [
      "prob-172-kth-largest-element-in-an-array",
      "prob-180-merge-k-sorted-lists",
      "prob-181-find-median-from-data-stream"
    ],
    "problems": [
      "prob-172-kth-largest-element-in-an-array",
      "prob-180-merge-k-sorted-lists",
      "prob-181-find-median-from-data-stream"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 114,
    "day": 114,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Recursion Patterns",
    "objectives": "Subsets, permutations, combination sum",
    "objective": "Subsets, permutations, combination sum",
    "keywords": [
      "recursion",
      "backtracking",
      "patterns"
    ],
    "suggestedProblemIds": [
      "prob-121-subsets",
      "prob-123-combination-sum",
      "prob-127-palindrome-partitioning"
    ],
    "problems": [
      "prob-121-subsets",
      "prob-123-combination-sum",
      "prob-127-palindrome-partitioning"
    ],
    "targetCount": 3,
    "estimatedMinutes": 105,
    "effort": "medium",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 115,
    "day": 115,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "objectives": "N-Queens, Sudoku solver, word search",
    "objective": "N-Queens, Sudoku solver, word search",
    "keywords": [
      "recursion",
      "backtracking",
      "hard"
    ],
    "suggestedProblemIds": [
      "prob-129-n-queens",
      "prob-130-sudoku-solver"
    ],
    "problems": [
      "prob-129-n-queens",
      "prob-130-sudoku-solver"
    ],
    "targetCount": 2,
    "estimatedMinutes": 75,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 116,
    "day": 116,
    "dayType": "mock",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Mock",
    "subtopic": "Mock Interview Session 1",
    "objectives": "Timed 3-problem mock: Array + DP + Graph cross-topic",
    "objective": "Timed 3-problem mock: Array + DP + Graph cross-topic",
    "keywords": [
      "mixed",
      "mock",
      "interview",
      "session"
    ],
    "suggestedProblemIds": [
      "prob-47-count-subarray-sum-equals-k",
      "prob-272-coin-change-ii-number-of-ways",
      "prob-238-alien-dictionary"
    ],
    "problems": [
      "prob-47-count-subarray-sum-equals-k",
      "prob-272-coin-change-ii-number-of-ways",
      "prob-238-alien-dictionary"
    ],
    "targetCount": 3,
    "estimatedMinutes": 120,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase",
    "isMock": true
  },
  {
    "dayNumber": 117,
    "day": 117,
    "dayType": "mock",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Mock",
    "subtopic": "Mock Interview Session 2",
    "objectives": "Timed 3-problem mock: Tree + Greedy + Binary Search cross-topic",
    "objective": "Timed 3-problem mock: Tree + Greedy + Binary Search cross-topic",
    "keywords": [
      "mixed",
      "mock",
      "interview",
      "session"
    ],
    "suggestedProblemIds": [
      "prob-344-maximum-width-of-binary-tree",
      "prob-192-jump-game-ii-minimum-jumps",
      "prob-74-minimum-days-to-make-m-bouquets"
    ],
    "problems": [
      "prob-344-maximum-width-of-binary-tree",
      "prob-192-jump-game-ii-minimum-jumps",
      "prob-74-minimum-days-to-make-m-bouquets"
    ],
    "targetCount": 3,
    "estimatedMinutes": 120,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase",
    "isMock": true
  },
  {
    "dayNumber": 118,
    "day": 118,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Weakness Correction",
    "subtopic": "Targeted Reattempts — Day 1",
    "objectives": "Reattempt the 3-5 hardest unsolved/failed problems from the whole roadmap",
    "objective": "Reattempt the 3-5 hardest unsolved/failed problems from the whole roadmap",
    "keywords": [
      "weakness",
      "correction",
      "targeted",
      "reattempts",
      "day"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 90,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase",
    "isDynamic": true,
    "dynamicNote": "Problems selected from your SRS queue (Hard + Failed problems)"
  },
  {
    "dayNumber": 119,
    "day": 119,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Weakness Correction",
    "subtopic": "Targeted Reattempts — Day 2",
    "objectives": "Pattern consolidation: review all weak topic patterns, reattempt 2-3 more",
    "objective": "Pattern consolidation: review all weak topic patterns, reattempt 2-3 more",
    "keywords": [
      "weakness",
      "correction",
      "targeted",
      "reattempts",
      "day"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 90,
    "effort": "hard",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase",
    "isDynamic": true,
    "dynamicNote": "Problems selected from your SRS queue (Hard + Failed problems)"
  },
  {
    "dayNumber": 120,
    "day": 120,
    "dayType": "assessment",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Assessment",
    "subtopic": "Readiness Assessment",
    "objectives": "Self-assessment: score your confidence per topic, set interview-readiness goal",
    "objective": "Self-assessment: score your confidence per topic, set interview-readiness goal",
    "keywords": [
      "final",
      "assessment",
      "readiness"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 60,
    "effort": "assessment",
    "priority": "high",
    "required": true,
    "phase": "Phase 6: Final Revision & Mock Phase",
    "isAssessment": true,
    "assessmentChecklist": [
      "Can you explain BFS/DFS trade-offs?",
      "Can you code a DP solution with memoization + tabulation?",
      "Can you handle sliding window variable-size problems?",
      "Can you implement BST operations (insert/delete/search) from scratch?",
      "Can you write Dijkstra's algorithm?",
      "Can you identify when to use greedy vs DP?",
      "Can you handle backtracking with pruning?",
      "Are you ready to apply for FAANG-tier interviews?"
    ]
  }
];

  const EXACT_STREAM_B_120 = [
  {
    "dayNumber": 1,
    "day": 1,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-21-largest-element-in-an-array",
      "prob-22-second-largest-and-second-smallest"
    ],
    "problems": [
      "prob-21-largest-element-in-an-array",
      "prob-22-second-largest-and-second-smallest"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 2,
    "day": 2,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-27-linear-search",
      "prob-23-check-if-array-is-sorted-and-rotated"
    ],
    "problems": [
      "prob-27-linear-search",
      "prob-23-check-if-array-is-sorted-and-rotated"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 3,
    "day": 3,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-24-remove-duplicates-from-sorted-array",
      "prob-370-left-rotate-an-array-by-one"
    ],
    "problems": [
      "prob-24-remove-duplicates-from-sorted-array",
      "prob-370-left-rotate-an-array-by-one"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 4,
    "day": 4,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-26-move-zeroes-to-end",
      "prob-28-union-of-two-sorted-arrays"
    ],
    "problems": [
      "prob-26-move-zeroes-to-end",
      "prob-28-union-of-two-sorted-arrays"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 5,
    "day": 5,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-29-find-missing-number",
      "prob-30-max-consecutive-ones"
    ],
    "problems": [
      "prob-29-find-missing-number",
      "prob-30-max-consecutive-ones"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 6,
    "day": 6,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-31-single-number-find-element-appearing-once",
      "prob-368-count-frequency-of-elements-in-array"
    ],
    "problems": [
      "prob-31-single-number-find-element-appearing-once",
      "prob-368-count-frequency-of-elements-in-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 7,
    "day": 7,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-369-find-highest-lowest-frequency-element",
      "prob-34-two-sum"
    ],
    "problems": [
      "prob-369-find-highest-lowest-frequency-element",
      "prob-34-two-sum"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 8,
    "day": 8,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 9,
    "day": 9,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-36-majority-element-n-2",
      "prob-39-best-time-to-buy-and-sell-stock"
    ],
    "problems": [
      "prob-36-majority-element-n-2",
      "prob-39-best-time-to-buy-and-sell-stock"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 10,
    "day": 10,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-42-leaders-in-an-array",
      "prob-48-pascal-s-triangle"
    ],
    "problems": [
      "prob-42-leaders-in-an-array",
      "prob-48-pascal-s-triangle"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 11,
    "day": 11,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-25-rotate-array-by-k-elements-left-right",
      "prob-35-sort-colors-0s-1s-2s"
    ],
    "problems": [
      "prob-25-rotate-array-by-k-elements-left-right",
      "prob-35-sort-colors-0s-1s-2s"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 12,
    "day": 12,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-32-longest-subarray-with-sum-k-positives",
      "prob-33-longest-subarray-with-sum-k-positives-negatives"
    ],
    "problems": [
      "prob-32-longest-subarray-with-sum-k-positives",
      "prob-33-longest-subarray-with-sum-k-positives-negatives"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 13,
    "day": 13,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-37-maximum-subarray-kadane-s-algorithm",
      "prob-38-print-maximum-subarray-sum-subarray"
    ],
    "problems": [
      "prob-37-maximum-subarray-kadane-s-algorithm",
      "prob-38-print-maximum-subarray-sum-subarray"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 14,
    "day": 14,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Arrays & Hashing",
    "subtopic": "Revision: Arrays & Hashing",
    "objectives": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "objective": "Recall array manipulation patterns: two-pointer, prefix sum, HashMap tricks",
    "keywords": [
      "arrays",
      "hashing",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-40-rearrange-array-elements-by-sign",
      "prob-41-next-permutation"
    ],
    "problems": [
      "prob-40-rearrange-array-elements-by-sign",
      "prob-41-next-permutation"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B1: Arrays & Hashing Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 15,
    "day": 15,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-60-binary-search-search-in-sorted-array",
      "prob-61-implement-lower-bound"
    ],
    "problems": [
      "prob-60-binary-search-search-in-sorted-array",
      "prob-61-implement-lower-bound"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 16,
    "day": 16,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 17,
    "day": 17,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-62-implement-upper-bound",
      "prob-63-search-insert-position"
    ],
    "problems": [
      "prob-62-implement-upper-bound",
      "prob-63-search-insert-position"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 18,
    "day": 18,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-371-floor-and-ceil-in-sorted-array",
      "prob-64-first-and-last-position-of-element-in-sorted-array"
    ],
    "problems": [
      "prob-371-floor-and-ceil-in-sorted-array",
      "prob-64-first-and-last-position-of-element-in-sorted-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 19,
    "day": 19,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-65-count-occurrences-in-sorted-array",
      "prob-66-search-in-rotated-sorted-array"
    ],
    "problems": [
      "prob-65-count-occurrences-in-sorted-array",
      "prob-66-search-in-rotated-sorted-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 20,
    "day": 20,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-67-search-in-rotated-sorted-array-ii-with-duplicates",
      "prob-68-find-minimum-in-rotated-sorted-array"
    ],
    "problems": [
      "prob-67-search-in-rotated-sorted-array-ii-with-duplicates",
      "prob-68-find-minimum-in-rotated-sorted-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 21,
    "day": 21,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-69-single-element-in-a-sorted-array",
      "prob-70-find-peak-element"
    ],
    "problems": [
      "prob-69-single-element-in-a-sorted-array",
      "prob-70-find-peak-element"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 22,
    "day": 22,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-71-square-root-of-an-integer",
      "prob-72-find-nth-root-of-integer-m"
    ],
    "problems": [
      "prob-71-square-root-of-an-integer",
      "prob-72-find-nth-root-of-integer-m"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 23,
    "day": 23,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Binary Search",
    "subtopic": "Revision: Binary Search",
    "objectives": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "objective": "Recall binary search templates: standard, lower/upper bound, search on answer",
    "keywords": [
      "binary",
      "search",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-73-koko-eating-bananas",
      "prob-74-minimum-days-to-make-m-bouquets"
    ],
    "problems": [
      "prob-73-koko-eating-bananas",
      "prob-74-minimum-days-to-make-m-bouquets"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B2: Binary Search Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 24,
    "day": 24,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 25,
    "day": 25,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-376-introduction-to-linked-list-traversal",
      "prob-377-insert-node-at-beginning-end-of-linked-list"
    ],
    "problems": [
      "prob-376-introduction-to-linked-list-traversal",
      "prob-377-insert-node-at-beginning-end-of-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 26,
    "day": 26,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-101-middle-of-the-linked-list",
      "prob-102-reverse-linked-list"
    ],
    "problems": [
      "prob-101-middle-of-the-linked-list",
      "prob-102-reverse-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 27,
    "day": 27,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-103-linked-list-cycle-detection",
      "prob-105-find-length-of-loop-in-linked-list"
    ],
    "problems": [
      "prob-103-linked-list-cycle-detection",
      "prob-105-find-length-of-loop-in-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 28,
    "day": 28,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-106-palindrome-linked-list",
      "prob-111-sort-a-ll-of-0-s-1-s-and-2-s"
    ],
    "problems": [
      "prob-106-palindrome-linked-list",
      "prob-111-sort-a-ll-of-0-s-1-s-and-2-s"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 29,
    "day": 29,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-112-intersection-point-of-two-linked-lists",
      "prob-104-linked-list-cycle-ii-find-start-of-cycle"
    ],
    "problems": [
      "prob-112-intersection-point-of-two-linked-lists",
      "prob-104-linked-list-cycle-ii-find-start-of-cycle"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 30,
    "day": 30,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-108-remove-nth-node-from-end-of-list",
      "prob-109-delete-middle-node-of-linked-list"
    ],
    "problems": [
      "prob-108-remove-nth-node-from-end-of-list",
      "prob-109-delete-middle-node-of-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 31,
    "day": 31,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-378-segregate-odd-and-even-nodes-in-linked-list",
      "prob-107-segregate-odd-and-even-nodes-in-ll"
    ],
    "problems": [
      "prob-378-segregate-odd-and-even-nodes-in-linked-list",
      "prob-107-segregate-odd-and-even-nodes-in-ll"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 32,
    "day": 32,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 33,
    "day": 33,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-379-sort-a-linked-list-of-0s-1s-and-2s",
      "prob-380-add-1-to-a-number-represented-as-linked-list"
    ],
    "problems": [
      "prob-379-sort-a-linked-list-of-0s-1s-and-2s",
      "prob-380-add-1-to-a-number-represented-as-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 34,
    "day": 34,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Linked List",
    "subtopic": "Revision: Linked List",
    "objectives": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "objective": "Recall LL patterns: fast/slow pointer, reversal, cycle detection, merge",
    "keywords": [
      "linked",
      "list",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-113-add-two-numbers-represented-by-ll",
      "prob-110-sort-linked-list-merge-sort-on-ll"
    ],
    "problems": [
      "prob-113-add-two-numbers-represented-by-ll",
      "prob-110-sort-linked-list-merge-sort-on-ll"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B3: Linked List Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 35,
    "day": 35,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-389-implement-stack-using-array",
      "prob-390-implement-queue-using-array"
    ],
    "problems": [
      "prob-389-implement-stack-using-array",
      "prob-390-implement-queue-using-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 36,
    "day": 36,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-391-implement-stack-using-linked-list",
      "prob-392-implement-queue-using-linked-list"
    ],
    "problems": [
      "prob-391-implement-stack-using-linked-list",
      "prob-392-implement-queue-using-linked-list"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 37,
    "day": 37,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-147-implement-queue-using-stacks",
      "prob-148-implement-stack-using-queues"
    ],
    "problems": [
      "prob-147-implement-queue-using-stacks",
      "prob-148-implement-stack-using-queues"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 38,
    "day": 38,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-145-valid-parentheses",
      "prob-146-min-stack"
    ],
    "problems": [
      "prob-145-valid-parentheses",
      "prob-146-min-stack"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 39,
    "day": 39,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-337-infix-to-postfix-conversion-using-stack",
      "prob-393-infix-to-prefix-conversion"
    ],
    "problems": [
      "prob-337-infix-to-postfix-conversion-using-stack",
      "prob-393-infix-to-prefix-conversion"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 40,
    "day": 40,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 41,
    "day": 41,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-338-prefix-to-infix-conversion",
      "prob-339-prefix-to-postfix-conversion"
    ],
    "problems": [
      "prob-338-prefix-to-infix-conversion",
      "prob-339-prefix-to-postfix-conversion"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 42,
    "day": 42,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-340-postfix-to-prefix-conversion",
      "prob-341-postfix-to-infix-conversion"
    ],
    "problems": [
      "prob-340-postfix-to-prefix-conversion",
      "prob-341-postfix-to-infix-conversion"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 43,
    "day": 43,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-149-next-greater-element-i",
      "prob-150-next-greater-element-ii-circular"
    ],
    "problems": [
      "prob-149-next-greater-element-i",
      "prob-150-next-greater-element-ii-circular"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 44,
    "day": 44,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Stack & Queue",
    "subtopic": "Revision: Stack & Queue",
    "objectives": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "objective": "Recall stack/queue patterns: monotonic stack, sliding window max, expression evaluation",
    "keywords": [
      "stack",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-151-next-smaller-element",
      "prob-394-number-of-nges-to-the-right"
    ],
    "problems": [
      "prob-151-next-smaller-element",
      "prob-394-number-of-nges-to-the-right"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B4: Stack & Queue Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 45,
    "day": 45,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-396-check-if-an-array-represents-a-min-heap",
      "prob-397-convert-min-heap-to-max-heap"
    ],
    "problems": [
      "prob-396-check-if-an-array-represents-a-min-heap",
      "prob-397-convert-min-heap-to-max-heap"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 46,
    "day": 46,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-458-last-stone-weight",
      "prob-399-replace-each-array-element-by-its-corresponding-rank"
    ],
    "problems": [
      "prob-458-last-stone-weight",
      "prob-399-replace-each-array-element-by-its-corresponding-rank"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 47,
    "day": 47,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-457-kth-largest-element-in-a-stream",
      "prob-172-kth-largest-element-in-an-array"
    ],
    "problems": [
      "prob-457-kth-largest-element-in-a-stream",
      "prob-172-kth-largest-element-in-an-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 48,
    "day": 48,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 49,
    "day": 49,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-173-kth-smallest-element-in-an-array",
      "prob-398-sort-a-k-sorted-array-nearly-sorted-array"
    ],
    "problems": [
      "prob-173-kth-smallest-element-in-an-array",
      "prob-398-sort-a-k-sorted-array-nearly-sorted-array"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 50,
    "day": 50,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-174-sort-k-sorted-nearly-sorted-array",
      "prob-175-k-closest-points-to-origin"
    ],
    "problems": [
      "prob-174-sort-k-sorted-nearly-sorted-array",
      "prob-175-k-closest-points-to-origin"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 51,
    "day": 51,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-176-top-k-frequent-elements",
      "prob-460-find-k-pairs-with-smallest-sums"
    ],
    "problems": [
      "prob-176-top-k-frequent-elements",
      "prob-460-find-k-pairs-with-smallest-sums"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 52,
    "day": 52,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-459-reorganize-string",
      "prob-177-task-scheduler"
    ],
    "problems": [
      "prob-459-reorganize-string",
      "prob-177-task-scheduler"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 53,
    "day": 53,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-178-hands-of-straights",
      "prob-462-seat-reservation-manager"
    ],
    "problems": [
      "prob-178-hands-of-straights",
      "prob-462-seat-reservation-manager"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 54,
    "day": 54,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Heap / Priority Queue",
    "subtopic": "Revision: Heap / Priority Queue",
    "objectives": "Recall heap patterns: K-th element, merge K, streaming median",
    "objective": "Recall heap patterns: K-th element, merge K, streaming median",
    "keywords": [
      "heap",
      "priority",
      "queue",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-179-design-twitter",
      "prob-180-merge-k-sorted-lists"
    ],
    "problems": [
      "prob-179-design-twitter",
      "prob-180-merge-k-sorted-lists"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B5: Heap Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 55,
    "day": 55,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-384-generate-all-binary-strings-without-consecutive-1s",
      "prob-120-generate-parentheses"
    ],
    "problems": [
      "prob-384-generate-all-binary-strings-without-consecutive-1s",
      "prob-120-generate-parentheses"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 56,
    "day": 56,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 57,
    "day": 57,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-121-subsets",
      "prob-385-count-subsequences-with-sum-k"
    ],
    "problems": [
      "prob-121-subsets",
      "prob-385-count-subsequences-with-sum-k"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 58,
    "day": 58,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-122-subsets-ii-with-duplicates",
      "prob-470-letter-case-permutation"
    ],
    "problems": [
      "prob-122-subsets-ii-with-duplicates",
      "prob-470-letter-case-permutation"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 59,
    "day": 59,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-123-combination-sum",
      "prob-124-combination-sum-ii-no-duplicates-1-use"
    ],
    "problems": [
      "prob-123-combination-sum",
      "prob-124-combination-sum-ii-no-duplicates-1-use"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 60,
    "day": 60,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-125-combination-sum-iii",
      "prob-126-letter-combinations-of-a-phone-number"
    ],
    "problems": [
      "prob-125-combination-sum-iii",
      "prob-126-letter-combinations-of-a-phone-number"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 61,
    "day": 61,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-471-restore-ip-addresses",
      "prob-127-palindrome-partitioning"
    ],
    "problems": [
      "prob-471-restore-ip-addresses",
      "prob-127-palindrome-partitioning"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 62,
    "day": 62,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-128-word-search-in-2d-grid",
      "prob-132-rat-in-a-maze-problem"
    ],
    "problems": [
      "prob-128-word-search-in-2d-grid",
      "prob-132-rat-in-a-maze-problem"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 63,
    "day": 63,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-131-m-coloring-problem",
      "prob-473-matchsticks-to-square"
    ],
    "problems": [
      "prob-131-m-coloring-problem",
      "prob-473-matchsticks-to-square"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 64,
    "day": 64,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 65,
    "day": 65,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-474-partition-to-k-equal-sum-subsets",
      "prob-129-n-queens"
    ],
    "problems": [
      "prob-474-partition-to-k-equal-sum-subsets",
      "prob-129-n-queens"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 66,
    "day": 66,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-130-sudoku-solver",
      "prob-386-expression-add-operators"
    ],
    "problems": [
      "prob-130-sudoku-solver",
      "prob-386-expression-add-operators"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B6: Recursion Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 67,
    "day": 67,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-127-palindrome-partitioning"
    ],
    "problems": [
      "prob-127-palindrome-partitioning"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 68,
    "day": 68,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-128-word-search-in-2d-grid"
    ],
    "problems": [
      "prob-128-word-search-in-2d-grid"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 69,
    "day": 69,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-132-rat-in-a-maze-problem"
    ],
    "problems": [
      "prob-132-rat-in-a-maze-problem"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 70,
    "day": 70,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-131-m-coloring-problem"
    ],
    "problems": [
      "prob-131-m-coloring-problem"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 71,
    "day": 71,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-473-matchsticks-to-square"
    ],
    "problems": [
      "prob-473-matchsticks-to-square"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 72,
    "day": 72,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 73,
    "day": 73,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-474-partition-to-k-equal-sum-subsets"
    ],
    "problems": [
      "prob-474-partition-to-k-equal-sum-subsets"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 74,
    "day": 74,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-129-n-queens"
    ],
    "problems": [
      "prob-129-n-queens"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 75,
    "day": 75,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-130-sudoku-solver"
    ],
    "problems": [
      "prob-130-sudoku-solver"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 76,
    "day": 76,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-386-expression-add-operators"
    ],
    "problems": [
      "prob-386-expression-add-operators"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 77,
    "day": 77,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-472-word-break-ii-all-sentences"
    ],
    "problems": [
      "prob-472-word-break-ii-all-sentences"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 78,
    "day": 78,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-133-word-break-ii-print-all-sentences"
    ],
    "problems": [
      "prob-133-word-break-ii-print-all-sentences"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 79,
    "day": 79,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Recursion & Backtracking",
    "subtopic": "Revision: Recursion & Backtracking",
    "objectives": "Recall recursion tree thinking, backtracking templates with pruning",
    "objective": "Recall recursion tree thinking, backtracking templates with pruning",
    "keywords": [
      "recursion",
      "backtracking",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 10,
    "priority": "normal",
    "required": false,
    "phase": "Phase B7: Hard Backtracking Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 80,
    "day": 80,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 81,
    "day": 81,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-16-selection-sort",
      "prob-17-bubble-sort"
    ],
    "problems": [
      "prob-16-selection-sort",
      "prob-17-bubble-sort"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 82,
    "day": 82,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-18-insertion-sort",
      "prob-328-recursive-bubble-sort"
    ],
    "problems": [
      "prob-18-insertion-sort",
      "prob-328-recursive-bubble-sort"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 83,
    "day": 83,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-329-recursive-insertion-sort",
      "prob-434-counting-sort"
    ],
    "problems": [
      "prob-329-recursive-insertion-sort",
      "prob-434-counting-sort"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 84,
    "day": 84,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-439-sort-array-by-parity-ii",
      "prob-19-merge-sort"
    ],
    "problems": [
      "prob-439-sort-array-by-parity-ii",
      "prob-19-merge-sort"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 85,
    "day": 85,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-20-quick-sort",
      "prob-435-radix-sort"
    ],
    "problems": [
      "prob-20-quick-sort",
      "prob-435-radix-sort"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 86,
    "day": 86,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-436-bucket-sort",
      "prob-437-wiggle-sort-ii"
    ],
    "problems": [
      "prob-436-bucket-sort",
      "prob-437-wiggle-sort-ii"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 87,
    "day": 87,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-438-minimum-swaps-to-sort-an-array",
      "prob-87-remove-outermost-parentheses"
    ],
    "problems": [
      "prob-438-minimum-swaps-to-sort-an-array",
      "prob-87-remove-outermost-parentheses"
    ],
    "targetCount": 2,
    "estimatedMinutes": 50,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 88,
    "day": 88,
    "dayType": "buffer",
    "isBuffer": true,
    "isBufferDay": true,
    "topic": "Buffer Day",
    "subtopic": "Buffer Day — No Scheduled Revision",
    "objectives": "Buffer day: no new revision assigned. Catch up or rest.",
    "objective": "Buffer day: no new revision assigned. Catch up or rest.",
    "keywords": [
      "buffer"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Learning Phase: Buffer Day"
  },
  {
    "dayNumber": 89,
    "day": 89,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-89-largest-odd-number-in-string"
    ],
    "problems": [
      "prob-89-largest-odd-number-in-string"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 90,
    "day": 90,
    "dayType": "revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Mixed Weak Topics",
    "subtopic": "Revision: Mixed Weak Topics",
    "objectives": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "objective": "Review weak areas: Sorting, Strings, Bit Manipulation — focus on unsure patterns",
    "keywords": [
      "mixed",
      "weak",
      "topics",
      "revision"
    ],
    "suggestedProblemIds": [
      "prob-90-longest-common-prefix"
    ],
    "problems": [
      "prob-90-longest-common-prefix"
    ],
    "targetCount": 1,
    "estimatedMinutes": 30,
    "priority": "normal",
    "required": false,
    "phase": "Phase B8: Mixed Weak Topics Revision",
    "revisionNote": "Lighter revision pass — focus on pattern recall, not deep re-learning"
  },
  {
    "dayNumber": 91,
    "day": 91,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 92,
    "day": 92,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 93,
    "day": 93,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 94,
    "day": 94,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 95,
    "day": 95,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 96,
    "day": 96,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 97,
    "day": 97,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 98,
    "day": 98,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 99,
    "day": 99,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 100,
    "day": 100,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 101,
    "day": 101,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 102,
    "day": 102,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 103,
    "day": 103,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 104,
    "day": 104,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 105,
    "day": 105,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 106,
    "day": 106,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 107,
    "day": 107,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 108,
    "day": 108,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 109,
    "day": 109,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 110,
    "day": 110,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 111,
    "day": 111,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 112,
    "day": 112,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 113,
    "day": 113,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 114,
    "day": 114,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 115,
    "day": 115,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 116,
    "day": 116,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 117,
    "day": 117,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 118,
    "day": 118,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 119,
    "day": 119,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  },
  {
    "dayNumber": 120,
    "day": 120,
    "dayType": "final_revision",
    "isBuffer": false,
    "isBufferDay": false,
    "topic": "Final Phase",
    "subtopic": "See Stream A for today's tasks",
    "objectives": "Final phase: Stream B not assigned; Stream A covers all review.",
    "objective": "Final phase: Stream B not assigned; Stream A covers all review.",
    "keywords": [
      "final",
      "revision"
    ],
    "suggestedProblemIds": [],
    "problems": [],
    "targetCount": 0,
    "estimatedMinutes": 0,
    "priority": "low",
    "required": false,
    "phase": "Phase 6: Final Revision & Mock Phase"
  }
];

  const RoadmapCurriculumData = {
    CURRICULUM_ORDER_VERSION: CURRICULUM_ORDER_VERSION,
    PEDAGOGICAL_120: EXACT_PEDAGOGICAL_120,
    TAXONOMY_AUDIT: CURRICULUM_TAXONOMY_AUDIT,
    STREAM_A: EXACT_STREAM_A_120,
    STREAM_B: EXACT_STREAM_B_120,
    BUFFER_CALENDAR_DAYS: BUFFER_CALENDAR_DAYS,

    getPedagogicalDay(dayNumber) {
      if (!dayNumber || dayNumber < 1) return EXACT_PEDAGOGICAL_120[0];
      if (dayNumber > 120) {
        const base = EXACT_PEDAGOGICAL_120[(dayNumber - 1) % 120];
        return {
          ...base,
          dayNumber: dayNumber,
          phase: 'Days 121+: Mastery Maintenance & Mixed Mock Interviews'
        };
      }
      return EXACT_PEDAGOGICAL_120[dayNumber - 1];
    },

    getStreamADay(dayNumber) {
      if (!dayNumber || dayNumber < 1) return EXACT_STREAM_A_120[0];
      if (dayNumber > 120) {
        const base = EXACT_STREAM_A_120[(dayNumber - 1) % 120];
        return {
          ...base,
          dayNumber: dayNumber,
          day: dayNumber,
          phase: 'Days 121+: Mastery Maintenance & Mixed Mock Interviews'
        };
      }
      return EXACT_STREAM_A_120[dayNumber - 1];
    },

    getStreamBDay(dayNumber) {
      if (!dayNumber || dayNumber < 1) return EXACT_STREAM_B_120[0];
      if (dayNumber > 120) {
        const base = EXACT_STREAM_B_120[(dayNumber - 1) % 120];
        return {
          ...base,
          dayNumber: dayNumber,
          day: dayNumber,
          phase: 'Days 121+: Extended Foundations & Maintenance'
        };
      }
      return EXACT_STREAM_B_120[dayNumber - 1];
    },

    isBufferDay(dayNum) {
      return dayNum >= 1 && dayNum <= 90 && BUFFER_CALENDAR_DAYS.has(dayNum);
    },

    isFinalPhaseDay(dayNum) {
      return dayNum >= 91 && dayNum <= 120;
    },

    getLearningDayIndex(calDay) {
      if (calDay < 1 || calDay > 90) return null;
      if (BUFFER_CALENDAR_DAYS.has(calDay)) return null;
      let ld = 0;
      for (let d = 1; d <= calDay; d++) {
        if (!BUFFER_CALENDAR_DAYS.has(d)) ld++;
      }
      return ld;
    },

    getTopicSummary() {
      const topics = {};
      EXACT_STREAM_A_120.forEach(day => {
        if (!day.isBuffer && day.topic) {
          if (!topics[day.topic]) topics[day.topic] = { days: 0, problems: 0 };
          topics[day.topic].days++;
          topics[day.topic].problems += (day.suggestedProblemIds || []).length;
        }
      });
      return topics;
    },

    getStreamBTopicSummary() {
      const topics = {};
      EXACT_STREAM_B_120.forEach(day => {
        if (!day.isBuffer && day.topic && day.topic !== 'Final Phase' && day.topic !== 'Open Revision') {
          if (!topics[day.topic]) topics[day.topic] = { days: 0, problems: 0 };
          topics[day.topic].days++;
          topics[day.topic].problems += (day.suggestedProblemIds || []).length;
        }
      });
      return topics;
    },

    getTaxonomyCoverageSummary() {
      let totalPatterns = 0;
      let coveredPatterns = 0;
      let coreTotal = 0;
      let coreCovered = 0;

      CURRICULUM_TAXONOMY_AUDIT.forEach(area => {
        area.patterns.forEach(pat => {
          totalPatterns++;
          if (pat.coveredIn120Roadmap) coveredPatterns++;
          if (pat.tier === 'Core') {
            coreTotal++;
            if (pat.coveredIn120Roadmap) coreCovered++;
          }
        });
      });

      return {
        totalPatterns,
        coveredPatterns,
        coveragePct: totalPatterns > 0 ? Math.round((coveredPatterns / totalPatterns) * 100) : 100,
        coreTotal,
        coreCovered,
        coreCoveragePct: coreTotal > 0 ? Math.round((coreCovered / coreTotal) * 100) : 100,
        catalogSize: 479
      };
    }
  };

  return RoadmapCurriculumData;
}));

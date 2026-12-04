import { describe, expect, test } from "vitest";
import quick_sort from "../../problems/quickSort/quickSort";

describe("QuickSort algorithm", () => {
  test("sorts a mixed array", () => {
    const arr = [9, 3, 7, 4, 69, 420, 42];
    quick_sort(arr);
    expect(arr).toEqual([3, 4, 7, 9, 42, 69, 420]);
  });

  test("empty array", () => {
    const arr: number[] = [];
    quick_sort(arr);
    expect(arr).toEqual([]);
  });

  test("single item", () => {
    const arr = [42];
    quick_sort(arr);
    expect(arr).toEqual([42]);
  });

  test("already sorted", () => {
    const arr = [1, 2, 3, 4, 5];
    quick_sort(arr);
    expect(arr).toEqual([1, 2, 3, 4, 5]);
  });

  test("reverse sorted", () => {
    const arr = [5, 4, 3, 2, 1];
    quick_sort(arr);
    expect(arr).toEqual([1, 2, 3, 4, 5]);
  });

  test("duplicates", () => {
    const arr = [4, 2, 4, 1, 2, 4];
    quick_sort(arr);
    expect(arr).toEqual([1, 2, 2, 4, 4, 4]);
  });

  test("negatives", () => {
    const arr = [3, -1, 0, -7, 2];
    quick_sort(arr);
    expect(arr).toEqual([-7, -1, 0, 2, 3]);
  });
});

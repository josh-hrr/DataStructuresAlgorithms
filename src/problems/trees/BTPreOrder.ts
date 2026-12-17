type BinaryNode<T> = {
  value: T;
  left?: BinaryNode<T> | null;
  right?: BinaryNode<T> | null;
};

function walk(
  curr: BinaryNode<number> | null | undefined,
  path: number[],
): number[] {
  if (!curr) {
    return path;
  }
  //pre
  path.push(curr.value);
  //recurse
  walk(curr.left, path);
  walk(curr.right, path);
  //post
  return path;
}
export default function pre_order_search(head: BinaryNode<number>): number[] {
  const path: number[] = [];
  walk(head, path);
  return path;
}

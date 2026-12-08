type Node<T> = {
  value: T;
  next?: Node<T>;
  prev?: Node<T>;
};

export default class DoublyLinkedListReview1<T> {
  public length: number;
  private head?: Node<T>;
  private tail?: Node<T>;
  constructor() {
    this.length = 0;
    this.head = undefined;
    this.tail = undefined;
  }
  prepend(item: T): void {
    const node = { value: item } as Node<T>;
    this.length++;
    if (!this.head) {
      this.head = node;
      this.tail = node;
    }
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
  }
  append(item: T): void {
    const node = { value: item } as Node<T>;
    this.length++;
    if (!this.tail) {
      this.head = node;
      this.tail = node;
    }
    this.tail.next = node;
    node.prev = this.tail;
    this.tail = node;
  }
  insertAt(item: T, idx: number): void {
    if (idx > this.length) {
      throw Error(" Oh no! ");
    }
    if (idx === this.length) {
      this.append(item);
      return;
    }
    if (idx === 0) {
      this.prepend(item);
      return;
    }
    this.length++;
    const node = { value: item } as Node<T>;
    let curr = this.head;
    for (let i = 0; curr && i < idx; i++) {
      curr = curr.next;
    }
    curr = curr as Node<T>;
    node.next = curr;
    node.prev = curr.prev;
    curr.prev = node;
    if (node.next) {
      curr.prev.next = node;
    }
  }
  remove(item: T): T | undefined {
    let curr = this.head;
    for (let i = 0; curr && i < this.length; i++) {
      if (curr.value === item) {
        break;
      }
      curr = curr.next;
    }
    if (!curr) {
      return;
    }
    if (this.length === 0) {
      let out = this.head?.value;
      curr.next = undefined;
      curr.prev = undefined;
      return out;
    }
    this.length--;
    if (curr.prev) {
      curr.prev = curr.next;
    }
    if (curr.next) {
      curr.next = curr.prev;
    }
    if (curr === this.head) {
      this.head = curr.next;
    }
    if (curr === this.tail) {
      this.tail = curr.prev;
    }
    curr.next = undefined;
    curr.prev = undefined;
    return curr.value;
  }
}

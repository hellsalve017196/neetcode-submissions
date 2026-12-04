class HashTable {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.size = 0;
    this.buckets = new Array(capacity).fill(null).map(() => []);
  }

  _hash(key) {
    return key % this.capacity;
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    const bucket = this.buckets[this._hash(key)];
    for (const [k, v] of bucket) {
      if (k === key) return v;
    }
    return -1;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  insert(key, value) {
    // check load factor BEFORE inserting
    if ((this.size + 1) / this.capacity >= 0.5) {
      this.resize();
    }

    const index = this._hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value; // replace existing
        return;
      }
    }

    bucket.push([key, value]);
    this.size++;
  }

  /**
   * @param {number} key
   * @returns {boolean}
   */
  remove(key) {
    const bucket = this.buckets[this._hash(key)];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
  }

  getSize() {
    return this.size;
  }

  getCapacity() {
    return this.capacity;
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (const bucket of oldBuckets) {
      for (const [k, v] of bucket) {
        const index = this._hash(k);
        this.buckets[index].push([k, v]);
        this.size++;
      }
    }
  }
}
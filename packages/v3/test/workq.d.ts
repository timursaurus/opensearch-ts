declare module "workq" {
  interface Queue {
    add(job: (...args: any[]) => void, ...params: any[]): Queue;
    drain(fn: (done: () => void) => void): Queue;
  }

  function workq(opts?: { singleton?: boolean }): Queue;
  export = workq;
}

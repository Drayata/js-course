function samplePromise() {
  return Promise.resolve("Drayata");
}

const name = await samplePromise();
console.log(name);

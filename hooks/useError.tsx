function useError(message = "Error Occurred") {
  const number = Math.random();

  console.log({Value : number})
  if (number > 0.5) throw Error(message);

  return true;
}

export default useError;

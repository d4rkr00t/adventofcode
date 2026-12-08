export function solution(
  inputTest: string,
  inputFull: string,
  solutionFn: (input: string, isTest: boolean) => any,
  runFull: boolean = false,
) {
  try {
    console.log("[TEST]");
    let res = solutionFn(inputTest, true);
    console.log(res);
  } catch (e) {
    console.log("[TEST] Error", e);
  }

  if (runFull) {
    try {
      console.log("[FULL]");
      let res = solutionFn(inputFull, false);
      console.log(res);
    } catch (e) {
      console.log("[FULL] Error", e);
    }
  }
}

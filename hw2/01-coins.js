/** Exercise 01 - Coins **/

// Add your function here

// this was initial implementation, I want to simplify it
function calculateChangeOld(money) {
  if (money > 100) return "Error: the number is too large";
  var retString = "";
  if (Math.trunc(money)) {
    retString += Math.trunc(money);
    retString += money > 1 ? " dollars, " : " dollar, ";
    money -= Math.trunc(money);
  }
  if (money / 0.25 >= 1) {
    retString += Math.trunc(money / 0.25);
    retString += Math.trunc(money / 0.25) > 1 ? " quarters, " : " quarter, ";
    money -= Math.trunc(money / 0.25) * 0.25;
  }
  if (money / 0.1 >= 1) {
    retString += Math.trunc(money / 0.1);
    retString += Math.trunc(money / 0.1) > 1 ? " dimes, " : " dime, ";
    money -= Math.trunc(money / 0.1) * 0.1;
  }
  if (money / 0.05 >= 1) {
    retString += Math.trunc(money / 0.05);
    retString += Math.trunc(money / 0.05) > 1 ? " nickels, " : " nickel, ";
    money -= Math.trunc(money / 0.05) * 0.05;
  }
  if (money) {
    retString += Math.trunc(money * 100);
    retString += money > 0.01 ? " pennies, " : " penny, ";
  }
  if (retString.length > 3) {
    retString = retString.slice(0, -2) + retString.slice(-1);
  }
  return retString;
}

function calculateChange(money) {
  if (money > 100) return "Error: the number is too large";
  var retStr = "";
  const denoms = [1, 0.25, 0.1, 0.05, 0.01];
  const single = [
    " dollar, ",
    " quarter, ",
    " dime, ",
    " nickel, ",
    " penny, ",
  ];
  const plural = [
    " dollars, ",
    " quarters, ",
    " dimes, ",
    " nickels, ",
    " pennies, ",
  ];
  for (let i = 0; i < denoms.length; ++i) {
    console.log(Math.round(money));
    if (
      i == denoms.length - 1
        ? Math.round(money * 100)
        : Math.trunc(money / denoms[i])
    ) {
      retStr +=
        i == denoms.length - 1
          ? Math.round(money * 100)
          : Math.trunc(money / denoms[i]);
      retStr += Math.trunc(money / denoms[i]) > 1 ? plural[i] : single[i];
      money -=
        money < 0.05
          ? Math.round(money)
          : Math.trunc(money / denoms[i]) * denoms[i];
    }
  }
  retStr = retStr.slice(0, -2) + retStr.slice(-1);
  return retStr;
}

// Sample test cases
console.log(calculateChange(4.62));
// $4.62 ==> 4 dollars, 2 quarters, 1 dime, 2 pennies
console.log(calculateChange(0.16));
// $0.16 ==> 1 dime, 1 nickel, 1 penny
console.log(calculateChange(150.11));
// $150.11 ==> Error: the number is too large

// Add additional test cases here

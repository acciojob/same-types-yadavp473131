function isSameType(value1, value2) {
  //your js code here
	alert(value1);
	alert(value2);
	let value1Num = Number(value1);
	let value2Num = Number(value2);
	if(isNaN(value1Num) && isNaN(value2Num)){
		return true;
	}else if((!isNaN(value1Num) && isNaN(value2Num)) || isNaN(value1Num) && !isNaN(value2Num)){
		return false;
	}
	return true;
}

// do not change the code below.
let value1 = prompt("Enter Start of the Range.");
let value2 = prompt("Enter End Of the Range.");
alert(isSameType(value1, value2));

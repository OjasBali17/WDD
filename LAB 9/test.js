// square using function

function square(num) {
    return num * num;
}

console.log(square(4));


// even and odd using function

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return num + " is even";
    } else {
        return num + " is odd";
    }
}

console.log(checkEvenOdd(7));


// area of circle using function

function areaOfCircle(radius) {
    const area = 3.14159 * radius * radius;
    return "Area of circle with radius " + radius + " is: " + area;
}

console.log(areaOfCircle(5));


// area of rectangle using function

function areaOfRectangle(length, width) {
    const area = length * width;
    return "Area of rectangle with length " + length + " and width " + width + " is: " + area;
}

console.log(areaOfRectangle(5, 3));


// student grade using function

function checkStudentGrade(score) {
    if (score >= 90) {
        return "Grade: A";
    } else if (score >= 80) {
        return "Grade: B";
    } else if (score >= 70) {
        return "Grade: C";
    } else if (score >= 60) {
        return "Grade: D";
    } else {
        return "Grade: F";
    }
}

console.log(checkStudentGrade(85));


// factorial using function

function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result *= i;
    }

    return "Factorial of " + num + " is: " + result;
}

console.log(factorial(5));
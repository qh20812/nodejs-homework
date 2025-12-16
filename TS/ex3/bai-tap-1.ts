// Excercise 1: Convert the function below to a generic function:
// function echo(arg){
//     return arg;
// }

function echo<T>(arg: T): T {
    return arg;
}
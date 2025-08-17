import { Text, View } from "react-native";


export default function ExpenseSummary({periodName, expenses}:any){

    const expensesSum = expenses.reduce((sum: number, expense: number) => {
        return sum + expenses.amount
    }, 0);

    return <View>
            <Text>{periodName}</Text>
            <Text>${expensesSum.toFixed(2)}</Text>
        </View> 
}
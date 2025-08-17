import { Text, View } from "react-native";
import { ExpenseSummaryProps } from "../types/types";


export default function ExpenseSummary({periodName, expenses}:ExpenseSummaryProps){

    const expensesSum = expenses.reduce((sum: number, expense) => {
        return sum + expense.amount;
    }, 0);

    return <View>
            <Text>{periodName}</Text>
            <Text>${expensesSum.toFixed(2)}</Text>
        </View> 
}
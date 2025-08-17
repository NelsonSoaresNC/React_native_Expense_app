import { FlatList, Text, View } from "react-native";
import ExpenseSummary from "./ExpensesSummary";
import ExpensesList from "./ExpensesList";
import { ExpensesOutputProps } from "../types/types";


export default function ExpensesOutput({expenses, expensesPeriod}: ExpensesOutputProps){
    return <View>
        <ExpenseSummary expenses={expenses} periodName={expensesPeriod}/>
        <ExpensesList />
    </View>
}
import { FlatList, Text, View } from "react-native";
import ExpenseSummary from "./ExpensesSummary";
import ExpensesList from "./ExpensesList";


export default function ExpensesOutput({expenses, expensesPeriod}: any){
    return <View>
        <ExpenseSummary expenses={expenses} periodName={expensesPeriod}/>
        <ExpensesList />
    </View>
}
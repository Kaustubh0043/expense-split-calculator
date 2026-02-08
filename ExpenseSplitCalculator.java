import java.util.*;

public class ExpenseSplitCalculator {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of people: ");
        int n = sc.nextInt();
        sc.nextLine(); 

        ArrayList<String> people = new ArrayList<>();
        HashMap<String, Double> paidAmount = new HashMap<>();

        // Add people
        System.out.println("\nEnter names:");
        for (int i = 0; i < n; i++) {
            String name = sc.nextLine();
            people.add(name);
            paidAmount.put(name, 0.0);
        }

        System.out.print("\nEnter number of expenses: ");
        int expenses = sc.nextInt();
        sc.nextLine();

        double totalExpense = 0;

        // Add expenses
        for (int i = 0; i < expenses; i++) {
            System.out.println("\nExpense " + (i + 1));

            System.out.print("Who paid? ");
            String payer = sc.nextLine();

            System.out.print("Amount: ");
            double amount = sc.nextDouble();
            sc.nextLine();

            paidAmount.put(payer, paidAmount.get(payer) + amount);
            totalExpense += amount;
        }

        double share = totalExpense / n;

        System.out.println("\n===== Balance Summary =====");
        System.out.println("Total Expense: " + totalExpense);
        System.out.println("Each Person Share: " + share);

        for (String person : people) {
            double balance = paidAmount.get(person) - share;

            if (balance > 0)
                System.out.println(person + " should receive: " + balance);
            else if (balance < 0)
                System.out.println(person + " owes: " + (-balance));
            else
                System.out.println(person + " is settled up.");
        }

        sc.close();
    }
}

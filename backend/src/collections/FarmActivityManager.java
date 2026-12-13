
package collections;

import java.util.LinkedList;
import java.util.Scanner;

public class FarmActivityManager {

    public void manageActivities(Scanner sc) {

        LinkedList<String> activities = new LinkedList<>();

        int choice;

        do {

            System.out.println("\n================================");
            System.out.println("     FARM ACTIVITY MANAGEMENT");
            System.out.println("================================");

            System.out.println("1. Add Activity");
            System.out.println("2. View Activities");
            System.out.println("3. Remove First Activity");
            System.out.println("4. Remove Last Activity");
            System.out.println("5. Back to Main Menu");

            System.out.print("\nEnter your choice: ");

            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:

                    System.out.print("Enter Activity Name: ");
                    String activity = sc.nextLine();

                    activities.add(activity);

                    System.out.println("Activity added successfully!");
                    break;

                case 2:

                    System.out.println("\n--- FARM ACTIVITIES ---");

                    if (activities.isEmpty()) {
                        System.out.println("No activities available.");
                    } else {

                        for (int i = 0; i < activities.size(); i++) {
                            System.out.println(
                                (i + 1) + ". " + activities.get(i)
                            );
                        }
                    }

                    break;

                case 3:

                    if (!activities.isEmpty()) {
                        System.out.println(
                            "Removed: " + activities.removeFirst()
                        );
                    } else {
                        System.out.println("No activities available.");
                    }

                    break;

                case 4:

                    if (!activities.isEmpty()) {
                        System.out.println(
                            "Removed: " + activities.removeLast()
                        );
                    } else {
                        System.out.println("No activities available.");
                    }

                    break;

                case 5:

                    System.out.println("Returning to Main Menu...");
                    break;

                default:

                    System.out.println("Invalid choice!");
            }

        } while (choice != 5);
    }
}


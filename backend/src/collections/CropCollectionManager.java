
package collections;

import java.util.ArrayList;
import java.util.Scanner;

public class CropCollectionManager {

    public void manageCrops(Scanner sc) {

        ArrayList<String> crops = new ArrayList<>();

        int choice;

        do {

            System.out.println("\n================================");
            System.out.println("       CROP LIST MANAGEMENT");
            System.out.println("================================");

            System.out.println("1. Add Crop");
            System.out.println("2. View Crops");
            System.out.println("3. Remove Crop");
            System.out.println("4. Count Crops");
            System.out.println("5. Back to Main Menu");

            System.out.print("\nEnter your choice: ");

            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                case 1:

                    System.out.print("Enter Crop Name: ");
                    String crop = sc.nextLine();

                    crops.add(crop);

                    System.out.println("Crop added successfully!");
                    break;

                case 2:

                    System.out.println("\n--- CROP LIST ---");

                    if (crops.isEmpty()) {
                        System.out.println("No crops available.");
                    } else {

                        for (int i = 0; i < crops.size(); i++) {
                            System.out.println((i + 1) + ". " + crops.get(i));
                        }
                    }

                    break;

                case 3:

                    System.out.print("Enter crop number to remove: ");
                    int index = sc.nextInt();

                    if (index >= 1 && index <= crops.size()) {

                        crops.remove(index - 1);

                        System.out.println("Crop removed successfully!");

                    } else {
                        System.out.println("Invalid crop number!");
                    }

                    break;

                case 4:

                    System.out.println("Total crops: " + crops.size());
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


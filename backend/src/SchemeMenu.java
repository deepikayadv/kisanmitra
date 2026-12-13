
import java.util.ArrayList;
import java.util.Scanner;
import java.sql.SQLException;

import dao.SchemeDAO;
import model.Scheme;

public class SchemeMenu {

    public static void showMenu(Scanner sc) {

        SchemeDAO dao = new SchemeDAO();

        while (true) {

            System.out.println("\n================================");
            System.out.println("       GOVERNMENT SCHEMES");
            System.out.println("================================");
            System.out.println("1. View All Government Schemes");
            System.out.println("2. Search Scheme");
            System.out.println("3. Back to Main Menu");
            System.out.print("Enter your choice: ");

            int choice = sc.nextInt();
            sc.nextLine();

            try {

                switch (choice) {

                    case 1:

                        ArrayList<Scheme> schemes =
                                dao.viewAllSchemes();

                        if (schemes.isEmpty()) {
                            System.out.println("No schemes available.");
                        }

                        for (int i = 0; i < schemes.size(); i++) {

                            Scheme s = schemes.get(i);

                            System.out.println("\n--------------------------------");
                            System.out.println("Scheme ID: " + s.getSchemeId());
                            System.out.println("Scheme Name: " + s.getSchemeName());
                            System.out.println("Description: " + s.getDescription());
                            System.out.println("Benefits: " + s.getBenefits());
                            System.out.println("Eligibility: " + s.getEligibility());
                        }

                        break;

                    case 2:

                        System.out.print("Enter scheme name to search: ");
                        String name = sc.nextLine();

                        ArrayList<Scheme> result =
                                dao.searchScheme(name);

                        if (result.isEmpty()) {
                            System.out.println("No matching scheme found.");
                        } else {

                            for (int i = 0; i < result.size(); i++) {

                                Scheme s = result.get(i);

                                System.out.println("\nScheme Name: " + s.getSchemeName());
                                System.out.println("Description: " + s.getDescription());
                                System.out.println("Benefits: " + s.getBenefits());
                                System.out.println("Eligibility: " + s.getEligibility());
                            }
                        }

                        break;

                    case 3:
                        System.out.println("Returning to Main Menu...");
                        return;

                    default:
                        System.out.println("Invalid choice. Try again.");
                }

            } catch (SQLException e) {
                System.out.println("Database Error: " + e.getMessage());
            }
        }
    }
}


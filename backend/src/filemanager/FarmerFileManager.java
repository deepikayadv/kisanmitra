
package filemanager;

import java.io.*;
import java.util.ArrayList;
import model.Farmer;

public class FarmerFileManager {

    private final String fileName = "farmers.dat";

    // Save farmer records into a file
    public void saveFarmers(ArrayList<Farmer> farmers) {

        try (
            ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream(fileName)
            )
        ) {
            out.writeObject(farmers);

            System.out.println("Farmer data saved successfully!");

        } catch (IOException e) {
            System.out.println("Error saving farmer data: " + e.getMessage());
        }
    }

    // Load farmer records from a file
    @SuppressWarnings("unchecked")
    public ArrayList<Farmer> loadFarmers() {

        ArrayList<Farmer> farmers = new ArrayList<>();

        try (
            ObjectInputStream in = new ObjectInputStream(
                new FileInputStream(fileName)
            )
        ) {
            farmers = (ArrayList<Farmer>) in.readObject();

            System.out.println("Farmer data loaded successfully!");

        } catch (FileNotFoundException e) {
            System.out.println("No saved farmer records found.");

        } catch (IOException | ClassNotFoundException e) {
            System.out.println("Error loading farmer data: " + e.getMessage());
        }

        return farmers;
    }
}


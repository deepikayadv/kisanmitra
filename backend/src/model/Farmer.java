
package model;

import java.io.Serializable;

public class Farmer implements java.io.Serializable {

    private static final long serialVersionUID = 1L;

    private int farmerId;
    private String name;
    private String phone;
    private String location;

    // Constructor for new farmer registration
    public Farmer(String name, String phone, String location) {
        this.name = name;
        this.phone = phone;
        this.location = location;
    }

    // Constructor for farmers retrieved from MySQL
    public Farmer(int farmerId, String name, String phone, String location) {
        this.farmerId = farmerId;
        this.name = name;
        this.phone = phone;
        this.location = location;
    }

    public int getFarmerId() {
        return farmerId;
    }

    public String getName() {
        return name;
    }

    public String getPhone() {
        return phone;
    }

    public String getLocation() {
        return location;
    }
}



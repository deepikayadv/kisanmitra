
import { render, screen, fireEvent } from "@testing-library/react";
import Planner from "../pages/Planner.jsx";
import { useFarmer } from "../context/FarmerContext.jsx";

jest.mock("../context/FarmerContext.jsx", () => ({
  useFarmer: jest.fn()
}));

describe("Crop Planner", () => {
  const mockAddPlan = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useFarmer.mockReturnValue({
      currentFarmer: { id: 1 },
      plans: [],
      addPlan: mockAddPlan,
      updatePlan: jest.fn(),
      deletePlan: jest.fn()
    });
  });

  test("displays the Crop Planner heading", () => {
    render(<Planner />);

    expect(
      screen.getByRole("heading", { name: "Crop Planner" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("No matching crop plans found.")
    ).toBeInTheDocument();
  });

  test("adds a new crop plan", () => {
    render(<Planner />);

    fireEvent.change(screen.getByLabelText("Area (acres)"), {
      target: { value: "2" }
    });

    fireEvent.change(screen.getByLabelText("Sowing date"), {
      target: { value: "2026-12-15" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Save crop plan" })
    );

    expect(mockAddPlan).toHaveBeenCalledWith({
      crop: "Wheat",
      season: "Rabi",
      areaAcres: 2,
      sowingDate: "2026-12-15",
      expectedHarvestDate: "",
      notes: ""
    });
  });
});

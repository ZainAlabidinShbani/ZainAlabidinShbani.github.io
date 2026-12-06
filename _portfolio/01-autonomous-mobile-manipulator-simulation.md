---
title: "Autonomous Mobile Manipulator Simulation"
excerpt: "Mobile manipulation in simulation with ZMP stability analysis, RL benchmarking, and full ROS/Gazebo pick-and-place pipelines.<br/>"
collection: portfolio
---

This project combines two complementary mobile-manipulation efforts focused on robust autonomy in simulation.

## Highlights

- **Custom 4-DOF mobile manipulator (`mobile_manipulator_ws` / academic journey):** Designed and validated a 4-DOF mobile manipulator using static and dynamic **Zero Moment Point (ZMP)** stability analysis (safety factor > 1.5).
- **RL-based control:** Trained and benchmarked **PPO** and **SAC** reinforcement learning agents with shaped rewards in CoppeliaSim, Python, and ROS 2 Humble, achieving a **91.3% task success rate with SAC**.
- **Perception for manipulation:** Implemented and compared **YOLO-based RGB-D vs. monocular** object detection pipelines for manipulation tasks.
- **KUKA youBot simulation (`youbot-mobile-manipulator-simulation`):** Simulated a 5-DOF KUKA youBot in MATLAB, CoppeliaSim, and ROS Noetic with trajectory planning and observer-based feedback control.

## Links

- [mobile_manipulator_ws (ROS 2 Humble / Gazebo / MoveIt 2 / Nav2)](https://github.com/ZainAlabidinShbani/mobile_manipulator_ws)
- [youbot-mobile-manipulator-simulation](https://github.com/ZainAlabidinShbani/youbot-mobile-manipulator-simulation)
- [Mobile-Manipulator-Simulation-Academic-Project-Journey](https://github.com/ZainAlabidinShbani/Mobile-Manipulator-Simulation-Academic-Project-Journey)

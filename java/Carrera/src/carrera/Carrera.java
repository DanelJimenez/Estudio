/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package carrera;

import java.util.Random;

/**
 *
 * @author Danel
 */
public class Carrera {
    private int corredor1;
    private int corredor2;
    private int meta;
    private int obstaculo;

    private final Random random = new Random();
    
    public Carrera() {
    this.corredor1 = 0;
    this.corredor2 = 0;
    this.meta = 1000;
    this.obstaculo = 15;
}
    
}

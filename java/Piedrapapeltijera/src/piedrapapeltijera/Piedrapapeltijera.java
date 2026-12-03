/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package piedrapapeltijera;

import java.util.Random;
import java.util.Scanner;

public class Piedrapapeltijera {

    private int piedra;
    private int papel;
    private int tijera;
    private int jugadorpoints;
    private int computadorpoints;
    
    private final Random random = new Random();
    private final Scanner scanner = new Scanner(System.in);

    public Piedrapapeltijera() {
        this.piedra = 1;
        this.papel = 2;
        this.tijera = 3;
        this.jugadorpoints = 0;
        this.computadorpoints = 0;
    }

    public int tirarDado(int caras) {
        return random.nextInt(caras) + 1;
    }

    public void jugar() {

     int jugador;
     int computador;
             
     do {
        System.out.println("1. Piedra");
        System.out.println("2. Papel");
        System.out.println("3. Tijera");
        System.out.println("0. Salir");

        jugador = scanner.nextInt();
        if (jugador == 0) {break;}
        if (jugador < 1 || jugador > 3) {System.out.println("Opcion invalida");continue;}


    computador = tirarDado(3);
    System.out.println("Computador" + computador);
    if (jugador == computador) {System.out.println("Empate");
    }
       else if (
                (jugador == piedra && computador == tijera) ||
                (jugador == papel && computador == piedra) ||
                (jugador == tijera && computador == papel)
            ) {
                System.out.println("Ganaste");
                jugadorpoints ++;
    }

    else {System.out.println("Perdiste");
    computadorpoints ++;
    }
     }
    while (jugador != 0 && jugadorpoints < 2 && computadorpoints < 2);
  
   if (jugadorpoints == 2) {
    System.out.println("Ganador Jugador" + jugadorpoints);
}
   else if (computadorpoints == 2) {
     System.out.println("Ganador Computador: " + computadorpoints);
   }
    else {
    System.out.println("partida cancelada");
}
    }
        
    public static void main(String[] args) {Piedrapapeltijera juego = new Piedrapapeltijera();
        juego.jugar();
    }
    
    
}
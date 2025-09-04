package com.ecoceara.app.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;
import java.util.List;
import java.util.Arrays;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("usuariosAtivos", 1500);
        stats.put("desafiosConcluidos", 750);
        stats.put("kgReciclados", 2000);
        stats.put("arvoresPlantadas", 500);
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/dicas")
    public ResponseEntity<List<Map<String, String>>> getDicas() {
        List<Map<String, String>> dicas = Arrays.asList(
            createDica("Economia de Água", "Tome banhos mais curtos e feche a torneira ao escovar os dentes."),
            createDica("Descarte Correto", "Separe seu lixo em recicláveis e não recicláveis."),
            createDica("Energia", "Desligue aparelhos eletrônicos quando não estiver usando."),
            createDica("Compras", "Prefira produtos com menos embalagens e mais duráveis.")
        );
        
        return ResponseEntity.ok(dicas);
    }
    
    private Map<String, String> createDica(String titulo, String conteudo) {
        Map<String, String> dica = new HashMap<>();
        dica.put("titulo", titulo);
        dica.put("conteudo", conteudo);
        return dica;
    }
}


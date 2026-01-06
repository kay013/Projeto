package com.example.plataforma.controllers;

import com.example.plataforma.models.Serie;
import com.example.plataforma.services.SerieService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/series")
public class SerieController {

    private final SerieService service;

    public SerieController(SerieService service) {
        this.service = service;
    }

    @GetMapping
    public List<Serie> listar() {
        return service.listarTodos();
    }

    @PostMapping
    public Serie adicionar(@RequestBody Serie serie) {
        return service.salvar(serie);
    }
}

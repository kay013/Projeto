package com.example.plataforma.controllers;

import com.example.plataforma.models.Filme;
import com.example.plataforma.services.FilmeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/filmes")
public class FilmeController {

    private final FilmeService service;

    public FilmeController(FilmeService service) {
        this.service = service;
    }

    @GetMapping
    public List<Filme> listar() {
        return service.listarTodos();
    }

    @PostMapping
    public Filme adicionar(@RequestBody Filme filme) {
        return service.salvar(filme);
    }
}

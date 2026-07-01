package com.noovi.portal.controller;

import com.noovi.portal.model.Link;
import com.noovi.portal.repository.LinkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/links")
@CrossOrigin(origins = "*")
public class LinkController {

    @Autowired
    private LinkRepository linkRepository;

    @GetMapping
    public List<Link> getAllLinks() {
        return linkRepository.findAll();
    }

    @PostMapping
    public Link createLink(@RequestBody Link link) {
        return linkRepository.save(link);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Link> updateLink(@PathVariable Long id, @RequestBody Link linkDetails) {
        return linkRepository.findById(id)
                .map(link -> {
                    link.setIconType(linkDetails.getIconType());
                    link.setTitle(linkDetails.getTitle());
                    link.setDescription(linkDetails.getDescription());
                    link.setCategory(linkDetails.getCategory());
                    link.setLink(linkDetails.getLink());
                    Link updatedLink = linkRepository.save(link);
                    return ResponseEntity.ok(updatedLink);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLink(@PathVariable Long id) {
        return linkRepository.findById(id)
                .map(link -> {
                    linkRepository.delete(link);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/reset")
    public ResponseEntity<List<Link>> resetDefaults() {
        linkRepository.deleteAll();
        linkRepository.save(new Link("betta", "ABT Cervello", "Chamados e suporte", "TI", "https://www.cervelloesm.com.br/ABT/?page=aHR0cHM6Ly93d3cuY2VydmVsbG9lc20uY29tLmJyL0FCVC9Qb3J0YWwvSG9tZQ%3D%3D"));
        linkRepository.save(new Link("universidade", "Universidade Noovi", "Ensino e cursos", "Treinamento", "https://universidade.abtatividades.com.br/login/index.php"));
        linkRepository.save(new Link("ingles", "Inglês Edu", "Aulas de inglês", "Treinamento", "https://inglesedu.thinkific.com/collections"));
        linkRepository.save(new Link("holerite", "Holerite", "Consulta", "Financeiro", "http://erp.bettaglobal.com.br:8180/mgepes/html5/PortalRH/Login.html"));
        linkRepository.save(new Link("ponto", "Bate Ponto", "Registrar ponto", "RH", "https://hora-certa.bettaglobal.com.br/time-clock"));
        return ResponseEntity.ok(linkRepository.findAll());
    }
}

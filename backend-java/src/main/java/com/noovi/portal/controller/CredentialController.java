package com.noovi.portal.controller;

import com.noovi.portal.model.Credential;
import com.noovi.portal.repository.CredentialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/credentials")
@CrossOrigin(origins = "*")
public class CredentialController {

    @Autowired
    private CredentialRepository credentialRepository;

    @GetMapping
    public List<Credential> getAllCredentials() {
        return credentialRepository.findAll();
    }

    @PostMapping
    public Credential createCredential(@RequestBody Credential credential) {
        return credentialRepository.save(credential);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Credential> updateCredential(@PathVariable Long id, @RequestBody Credential details) {
        return credentialRepository.findById(id)
                .map(cred -> {
                    cred.setSiteName(details.getSiteName());
                    cred.setEmail(details.getEmail());
                    cred.setPassword(details.getPassword());
                    cred.setNotes(details.getNotes());
                    cred.setCategory(details.getCategory());
                    cred.setUrl(details.getUrl());
                    Credential updated = credentialRepository.save(cred);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCredential(@PathVariable Long id) {
        return credentialRepository.findById(id)
                .map(cred -> {
                    credentialRepository.delete(cred);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/reset")
    public ResponseEntity<List<Credential>> resetDefaults() {
        credentialRepository.deleteAll();
        credentialRepository.save(new Credential("Portal Noovi Cloud", "colaborador@noovi.com.br", "Noovi@Experience2026", "Acesso principal à intranet corporativa e folha de ponto", "Sistemas", "https://ais-pre-miyxbo35muq7b7cvlozjgi-826174505565.us-east1.run.app"));
        credentialRepository.save(new Credential("E-mail Outlook Corporativo", "colaborador.suporte@noovi.com.br", "SecureP@ssw0rd!Noovi", "E-mail oficial Outlook Exchange Noovi Cloud", "E-mail", "https://outlook.office.com"));
        credentialRepository.save(new Credential("Ferramenta Slack Noovi", "colaborador@noovi.com.br", "slack#noovi#992", "Canal de comunicação instantânea oficial", "Comunicação", "https://slack.com"));
        return ResponseEntity.ok(credentialRepository.findAll());
    }
}

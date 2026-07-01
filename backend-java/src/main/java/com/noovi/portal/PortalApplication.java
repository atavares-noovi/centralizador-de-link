package com.noovi.portal;

import com.noovi.portal.model.Link;
import com.noovi.portal.model.Credential;
import com.noovi.portal.repository.LinkRepository;
import com.noovi.portal.repository.CredentialRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class PortalApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortalApplication.class, args);
    }

    @Bean
    public CommandLineRunner initData(LinkRepository linkRepository, CredentialRepository credentialRepository) {
        return args -> {
            // Inicializando links padrao caso o banco esteja vazio
            if (linkRepository.count() == 0) {
                linkRepository.save(new Link("betta", "ABT Cervello", "Chamados e suporte", "TI", "https://www.cervelloesm.com.br/ABT/?page=aHR0cHM6Ly93d3cuY2VydmVsbG9lc20uY29tLmJyL0FCVC9Qb3J0YWwvSG9tZQ%3D%3D"));
                linkRepository.save(new Link("universidade", "Universidade Noovi", "Ensino e cursos", "Treinamento", "https://universidade.abtatividades.com.br/login/index.php"));
                linkRepository.save(new Link("ingles", "Inglês Edu", "Aulas de inglês", "Treinamento", "https://inglesedu.thinkific.com/collections"));
                linkRepository.save(new Link("holerite", "Holerite", "Consulta", "Financeiro", "http://erp.bettaglobal.com.br:8180/mgepes/html5/PortalRH/Login.html"));
                linkRepository.save(new Link("ponto", "Bate Ponto", "Registrar ponto", "RH", "https://hora-certa.bettaglobal.com.br/time-clock"));
            }

            // Inicializando credenciais padrao caso o banco esteja vazio
            if (credentialRepository.count() == 0) {
                credentialRepository.save(new Credential("Portal Noovi Cloud", "colaborador@noovi.com.br", "Noovi@Experience2026", "Acesso principal à intranet corporativa e folha de ponto", "Sistemas", "https://ais-pre-miyxbo35muq7b7cvlozjgi-826174505565.us-east1.run.app"));
                credentialRepository.save(new Credential("E-mail Outlook Corporativo", "colaborador.suporte@noovi.com.br", "SecureP@ssw0rd!Noovi", "E-mail oficial Outlook Exchange Noovi Cloud", "E-mail", "https://outlook.office.com"));
                credentialRepository.save(new Credential("Ferramenta Slack Noovi", "colaborador@noovi.com.br", "slack#noovi#992", "Canal de comunicação instantânea oficial", "Comunicação", "https://slack.com"));
            }
        };
    }
}

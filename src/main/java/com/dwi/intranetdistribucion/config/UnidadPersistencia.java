package com.dwi.intranetdistribucion.config;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.orm.jpa.persistenceunit.DefaultPersistenceUnitManager;

@Configuration
public class UnidadPersistencia {
    @Bean
    DefaultPersistenceUnitManager persistenceUnitManager(DataSource dataSource) {
        var manager = new DefaultPersistenceUnitManager();
        manager.setDefaultDataSource(dataSource);
        manager.setPersistenceXmlLocations("classpath:META-INF/persistence.xml");
        return manager;
    }
}

import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

@pytest.fixture
def driver():
    driver = webdriver.Chrome()
    yield driver
    driver.quit()

@ pytest.mark.parametrize('url', ['http://localhost:8000'])
def test_ball_bouncing(driver, url):
    driver.get(url)
    ball = driver.find_element(By.ID, 'ball')
    assert ball.value_of_css_property('background-color') == 'rgba(0, 0, 255, 1)'
    assert ball.value_of_css_property('border-radius') == '50%'
    assert ball.value_of_css_property('animation-name') == 'bounce'
    assert ball.value_of_css_property('animation-duration') == '2s'
    assert ball.value_of_css_property('animation-iteration-count') == 'infinite'

@ pytest.mark.parametrize('url', ['http://localhost:8000'])
def test_black_background(driver, url):
    driver.get(url)
    body = driver.find_element(By.TAG_NAME, 'body')
    assert body.value_of_css_property('background-color') == 'rgba(0, 0, 0, 1)'